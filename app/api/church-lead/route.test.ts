import { beforeEach, describe, expect, it, vi } from "vitest";

const insert = vi.fn(async (_row: Record<string, unknown>) => ({ error: null as unknown }));
const addChurchContact = vi.fn(async () => {});
vi.mock("dns/promises", () => ({ resolveMx: async () => [{ exchange: "mx", priority: 1 }] }));
const upsertChurchContact = vi.fn(async () => {});
vi.mock("@vercel/functions", () => ({ waitUntil: () => {} }));
vi.mock("@/lib/slicktext", () => ({ upsertChurchContact }));
vi.mock("@/lib/kit", () => ({ addChurchContact }));
vi.mock("@/lib/supabase", () => ({
  supabaseAdmin: () => ({
    from: () => ({
      select: () => ({ eq: () => ({ gte: () => ({ limit: async () => ({ data: [] }) }) }) }),
      insert,
    }),
  }),
}));

let ip = 0;
const post = async (over: Record<string, unknown> = {}) => {
  const { POST } = await import("./route");
  const res = await POST(
    new Request("http://x/api/church-lead", {
      method: "POST",
      headers: { "x-forwarded-for": `10.0.0.${++ip}` },
      body: JSON.stringify({
        firstName: "Ann",
        lastName: "Lee",
        phone: "555-010-2000",
        churchName: "Grace",
        email: "ann@church.org",
        role: "lead_pastor",
        preachers: "1-2",
        challenge: "time",
        investment: "ready",
        partnership: "equip",
        attribution: { utm_source: "fb" },
        elapsedMs: 20000,
        ...over,
      }),
    }) as never,
  );
  return { status: res.status, body: await res.json() };
};

describe("/api/church-lead", () => {
  beforeEach(() => {
    insert.mockClear();
    addChurchContact.mockClear();
    process.env.STRATEGY_BOOKING_URL = "https://example.test/book";
  });

  it("tags a qualified lead as having requested a call", async () => {
    await post();
    expect(addChurchContact).toHaveBeenCalledWith(expect.objectContaining({ tags: ["church-lead", "lead-pastor", "church-call-requested"] }));
  });

  it("sends the church website to Kit", async () => {
    await post({ churchWebsite: "grace.example" });
    expect(addChurchContact).toHaveBeenCalledWith(expect.objectContaining({ church: "Grace", churchWebsite: "grace.example" }));
  });

  it("stores the answers, partnership and UTM, and gives a qualified lead the calendar", async () => {
    const r = await post();
    expect(r.body).toEqual({ ok: true, outcome: "book", bookingUrl: "https://example.test/book" });
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({ partnership: "equip", utm_source: "fb", investment: "ready", name: "Ann Lee", phone: "555-010-2000" }));
  });
  it("sends everyone who submits to Kit, qualified or not", async () => {
    await post({ investment: "not_now" });
    expect(addChurchContact).toHaveBeenCalledWith({ email: "ann@church.org", firstName: "Ann", lastName: "Lee", phone: "555-010-2000", church: "Grace", churchWebsite: "", tags: ["church-lead", "lead-pastor", "church-call-not-ready"] });
    expect(upsertChurchContact).toHaveBeenCalledWith(expect.objectContaining({ phone: "555-010-2000", email: "ann@church.org" }));
  });
  it("never sends the calendar to someone who didn't qualify", async () => {
    const r = await post({ investment: "not_now" });
    expect(r.body.bookingUrl).toBe(null);
    expect(r.body.outcome).toBe("nurture");
  });
  it("silently drops honeypot submissions and rejects instant ones", async () => {
    expect((await post({ company_url: "spam" })).status).toBe(200);
    expect((await post({ elapsedMs: 200 })).status).toBe(400);
    expect(insert).not.toHaveBeenCalled();
  });
  it("reports a failed save instead of pretending it worked", async () => {
    insert.mockResolvedValueOnce({ error: new Error("no table") });
    expect((await post()).status).toBe(500);
  });
});
