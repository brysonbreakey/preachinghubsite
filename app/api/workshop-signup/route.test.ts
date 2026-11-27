import { beforeEach, describe, expect, it, vi } from "vitest";

const insert = vi.fn(async (_row: Record<string, unknown>) => ({ error: null as unknown }));
const addChurchContact = vi.fn(async (_c: { tags: string[] }) => {});
const upsertChurchContact = vi.fn(async () => {});
vi.mock("dns/promises", () => ({ resolveMx: async () => [{ exchange: "mx", priority: 1 }] }));
vi.mock("@vercel/functions", () => ({ waitUntil: () => {} }));
vi.mock("@/lib/slicktext", () => ({ upsertChurchContact }));
vi.mock("@/lib/kit", () => ({ addChurchContact }));
vi.mock("@/lib/supabase", () => ({ supabaseAdmin: () => ({ from: () => ({ insert }) }) }));

let ip = 0;
const post = async (over: Record<string, unknown> = {}) => {
  const { POST } = await import("./route");
  const res = await POST(
    new Request("http://x/api/workshop-signup", {
      method: "POST",
      headers: { "x-forwarded-for": `10.1.0.${++ip}` },
      body: JSON.stringify({ firstName: "Ann", lastName: "Lee", phone: "555-010-2000", churchName: "Grace", email: "ann@church.org", role: "lead_pastor", preachers: "1-2", elapsedMs: 20000, ...over }),
    }) as never,
  );
  return { status: res.status, body: await res.json() };
};

describe("/api/workshop-signup", () => {
  beforeEach(() => {
    insert.mockClear();
    addChurchContact.mockClear();
  });

  it("saves a church leader, tags them and counts them as a lead", async () => {
    const { status, body } = await post();
    expect(status).toBe(200);
    expect(body).toMatchObject({ next: "/workshop/watch", qualified: true });
    expect(insert.mock.calls[0][0]).toMatchObject({ email: "ann@church.org", role: "lead_pastor" });
    expect(addChurchContact.mock.calls[0][0].tags).toEqual(["church-lead", "lead-pastor", "church-workshop"]);
  });

  it("lets an individual preacher watch without counting them as a lead", async () => {
    expect((await post({ role: "individual" })).body).toMatchObject({ next: "/workshop/watch", qualified: false });
  });

  it("requires the qualifying answers", async () => {
    const { status, body } = await post({ role: "", preachers: "" });
    expect(status).toBe(400);
    expect(Object.keys(body.errors)).toEqual(["role", "preachers"]);
    expect(insert).not.toHaveBeenCalled();
  });
});
