import { beforeEach, describe, expect, it, vi } from "vitest";

const inserted = vi.fn();
const updated = vi.fn();
let matches = true;
const addChurchContact = vi.fn<(c: { tags: string[]; church?: string; churchSize?: string }) => Promise<void>>(async () => {});
const upsertChurchContact = vi.fn(async () => {});
vi.mock("dns/promises", () => ({ resolveMx: async () => [{ exchange: "mx", priority: 1 }] }));
vi.mock("@vercel/functions", () => ({ waitUntil: () => {} }));
vi.mock("@/lib/slicktext", () => ({ upsertChurchContact }));
vi.mock("@/lib/kit", () => ({ addChurchContact }));
vi.mock("@/lib/supabase", () => ({
  supabaseAdmin: () => ({
    from: () => ({
      insert: (row: unknown) => {
        inserted(row);
        return { select: () => ({ single: async () => ({ data: { id: "lead-1" }, error: null }) }) };
      },
      update: (row: unknown) => {
        updated(row);
        return { eq: () => ({ eq: () => ({ select: async () => ({ data: matches ? [{ id: "lead-1" }] : [], error: null }) }) }) };
      },
    }),
  }),
}));

let ip = 0;
const post = async (over: Record<string, unknown>) => {
  const { POST } = await import("./route");
  const res = await POST(
    new Request("http://x/api/workshop-signup", {
      method: "POST",
      headers: { "x-forwarded-for": `10.1.0.${++ip}` },
      body: JSON.stringify({ name: "Ann Lee", phone: "555-010-2000", email: "ann@church.org", elapsedMs: 20000, ...over }),
    }) as never,
  );
  return { status: res.status, body: await res.json() };
};
const church = { step: 2, leadId: "lead-1", churchName: "Grace", role: "lead_pastor", attendance: "100-249" };

describe("/api/workshop-signup", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    matches = true;
  });

  it("saves the contact at step 1, before any church details", async () => {
    const { body } = await post({ step: 1 });
    expect(body).toMatchObject({ leadId: "lead-1" });
    expect(inserted.mock.calls[0][0]).toMatchObject({ email: "ann@church.org", phone: "555-010-2000" });
    expect(addChurchContact.mock.calls[0][0].tags).toEqual(["church-lead", "church-workshop-started"]);
    expect(upsertChurchContact).toHaveBeenCalled();
  });

  it("adds the church details at step 2 and counts a church leader as a lead", async () => {
    const { body } = await post(church);
    expect(body).toMatchObject({ next: "/workshop/watch", qualified: true });
    expect(updated).toHaveBeenCalledWith({ church_name: "Grace", role: "lead_pastor", attendance: "100-249" });
    expect(addChurchContact.mock.calls[0][0].tags).toEqual(["church-lead", "lead-pastor", "church-workshop"]);
    expect(addChurchContact.mock.calls[0][0]).toMatchObject({ church: "Grace", churchSize: "100–249" });
    expect(inserted).not.toHaveBeenCalled();
  });

  it("lets an individual preacher watch without counting them as a lead", async () => {
    expect((await post({ ...church, role: "individual" })).body).toMatchObject({ qualified: false });
  });

  it("changes nothing when the id and email don't match", async () => {
    matches = false;
    expect((await post(church)).status).toBe(500);
    expect(addChurchContact).not.toHaveBeenCalled();
  });

  it("splits the one name field, and asks for a last name if it's missing", async () => {
    await post({ step: 1, name: "Mary  Jo Van Dyke" });
    expect(addChurchContact.mock.calls[0][0]).toMatchObject({ firstName: "Mary", lastName: "Jo Van Dyke" });
    const { status, body } = await post({ step: 1, name: "Ann" });
    expect(status).toBe(400);
    expect(body.errors).toEqual({ name: "Enter your first and last name." });
  });

  it("requires the qualifying answers", async () => {
    const { status, body } = await post({ ...church, role: "", attendance: "" });
    expect(status).toBe(400);
    expect(Object.keys(body.errors)).toEqual(["role", "attendance"]);
    expect(updated).not.toHaveBeenCalled();
  });
});
