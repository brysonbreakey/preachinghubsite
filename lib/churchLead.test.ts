import { describe, expect, it } from "vitest";
import { parseAttribution, parseStrategyLead, routeLead } from "@/lib/churchLead";
import { COMMON_INCLUSIONS, PARTNERSHIPS } from "@/lib/churches";

const good = {
  name: "Ann Lee",
  email: "Ann@Church.org",
  churchName: "Grace",
  role: "associate_pastor",
  preachers: "none",
  challenge: "time",
  investment: "potentially",
  partnership: "equip",
};

describe("church lead routing", () => {
  it("books associate pastors with no preachers yet who might invest", () => {
    expect(routeLead({ role: "associate_pastor", investment: "potentially" })).toBe("book");
    expect(routeLead({ role: "lead_pastor", investment: "ready" })).toBe("book");
  });
  it("sends free-resource seekers to the training", () => {
    expect(routeLead({ role: "lead_pastor", investment: "not_now" })).toBe("nurture");
  });
  it("sends individual preachers to the individual offering, whatever they say about investing", () => {
    expect(routeLead({ role: "individual", investment: "ready" })).toBe("individual");
  });
});

describe("church lead validation", () => {
  it("accepts a complete lead, website optional", () => {
    const r = parseStrategyLead(good);
    expect(r.ok && r.value.email).toBe("ann@church.org");
  });
  it("names every missing field", () => {
    const r = parseStrategyLead({ name: "Ann", role: "bishop" });
    expect(!r.ok && Object.keys(r.errors).sort()).toEqual(["challenge", "churchName", "email", "investment", "name", "preachers", "role"]);
  });
  it("drops an unknown partnership and unknown attribution keys", () => {
    const r = parseStrategyLead({ ...good, partnership: "gold" });
    expect(r.ok && r.value.partnership).toBe(null);
    expect(parseAttribution({ utm_source: "fb", evil: "x", referrer: 5 })).toEqual({ utm_source: "fb" });
  });
});

describe("published pricing", () => {
  it("keeps the prices, licenses and coaching minutes", () => {
    expect(PARTNERSHIPS.map((p) => p.price)).toEqual([199, 399, 699]);
    expect(PARTNERSHIPS[0].includes).toContain("3 full PreachingHub licenses");
    expect(PARTNERSHIPS[0].includes.join()).not.toMatch(/private coaching/i);
    expect(PARTNERSHIPS[1].includes).toContain("30 minutes of private coaching every month");
    expect(PARTNERSHIPS[2].includes).toEqual(expect.arrayContaining(["5 total PreachingHub licenses", "60 total minutes of private coaching every month"]));
    expect(COMMON_INCLUSIONS).toHaveLength(14);
  });
});
