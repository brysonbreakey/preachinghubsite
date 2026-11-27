import { afterEach, describe, expect, it, vi } from "vitest";
import { leadSummary, sendLeadEmail } from "./leadEmail";
import type { StrategyLead } from "./churchLead";

const lead: StrategyLead = {
  firstName: "Ann", lastName: "Lee", name: "Ann Lee", email: "ann@church.org", phone: "555-010-2000",
  churchName: "Grace", churchWebsite: "grace.example", partnership: "equip",
  role: "lead_pastor", preachers: "1-2", challenge: "time", investment: "ready",
};

describe("lead alert email", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    delete process.env.RESEND_API_KEY;
  });

  it("lists everything about the lead in plain words", () => {
    const { subject, text } = leadSummary(lead, "book", { utm_source: "fb" }, "100-249");
    expect(subject).toBe("New call lead: Ann Lee, Grace");
    for (const line of ["Phone: 555-010-2000", "Website: grace.example", "Weekly attendance: 100–249", "Role: Lead/Senior Pastor", "Ad source: fb"]) {
      expect(text).toContain(line);
    }
  });

  it("sends to the founder with the lead as reply-to, and never throws", async () => {
    process.env.RESEND_API_KEY = "test";
    const fetch = vi.fn(async (_url: string, _init: { body: string }) => new Response("{}"));
    vi.stubGlobal("fetch", fetch);
    await sendLeadEmail(lead, "book", {}, async () => { throw new Error("db down"); });
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toMatchObject({ to: ["bryson@preachinghub.com"], reply_to: "ann@church.org" });
    fetch.mockRejectedValueOnce(new Error("offline"));
    await expect(sendLeadEmail(lead, "book", {}, async () => null)).resolves.toBeUndefined();
  });
});
