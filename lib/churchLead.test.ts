import { describe, expect, it } from "vitest";
import { churchTags, parseAttribution, parseStrategyLead, routeLead } from "@/lib/churchLead";
import { PARTNERSHIPS, STARTING_PRICE, WHAT_YOU_GET } from "@/lib/churches";

const good = {
  firstName: "Ann",
  lastName: "Lee",
  phone: "(555) 010-2000",
  churchName: "Grace",
  email: "Ann@Church.org",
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
  it("doesn't send free-resource seekers to the calendar", () => {
    expect(routeLead({ role: "lead_pastor", investment: "not_now" })).toBe("nurture");
  });
  it("sends individual preachers to the individual offering, whatever they say about investing", () => {
    expect(routeLead({ role: "individual", investment: "ready" })).toBe("individual");
  });
});

describe("church lead tags", () => {
  it("tags each pastoral role, and everyone as a church lead", () => {
    expect(churchTags("lead_pastor")).toEqual(["church-lead", "lead-pastor"]);
    expect(churchTags("executive_pastor")).toEqual(["church-lead", "exec-pastor"]);
    expect(churchTags("associate_pastor")).toEqual(["church-lead", "associate-pastor"]);
    expect(churchTags("youth_pastor")).toEqual(["church-lead", "youth-pastor"]);
    expect(churchTags("individual")).toEqual(["church-lead"]);
  });
});

describe("church lead validation", () => {
  it("accepts a complete lead, website optional", () => {
    const r = parseStrategyLead(good);
    expect(r.ok && r.value.email).toBe("ann@church.org");
  });
  it("names every missing field", () => {
    const r = parseStrategyLead({ firstName: "Ann", phone: "call me", role: "bishop" });
    expect(!r.ok && Object.keys(r.errors).sort()).toEqual(["churchName", "email", "lastName", "phone", "role"]);
  });
  it("drops an unknown partnership and unknown attribution keys", () => {
    const r = parseStrategyLead({ ...good, partnership: "gold" });
    expect(r.ok && r.value.partnership).toBe(null);
    expect(parseAttribution({ utm_source: "fb", evil: "x", referrer: 5 })).toEqual({ utm_source: "fb" });
  });
});

describe("published pricing", () => {
  it("keeps the prices, preacher counts and coaching minutes", () => {
    const [develop, equip, partner] = PARTNERSHIPS;
    expect(PARTNERSHIPS.map((p) => p.price)).toEqual([149, 299, 599]);
    expect(PARTNERSHIPS.map((p) => p.preachers)).toEqual([2, 3, 5]);
    expect(PARTNERSHIPS.map((p) => p.pastorAccount)).toEqual([false, true, true]);
    expect(develop.founding?.price).toBe(129);
    expect(STARTING_PRICE).toBe(129);
    expect(develop.includes.join()).not.toMatch(/private coaching/i);
    expect(equip.includes.join()).toContain("30 minutes of private coaching");
    expect(partner.includes.join()).toContain("60 minutes of private coaching");
    expect(WHAT_YOU_GET).toHaveLength(6);
  });
});

describe("booking form without the preachers, challenge and investment questions", () => {
  it("accepts a lead that skips them and sends it to the calendar", () => {
    const { preachers, challenge, investment, ...rest } = good;
    void preachers; void challenge; void investment;
    const r = parseStrategyLead(rest);
    expect(r.ok && [r.value.preachers, r.value.challenge, r.value.investment]).toEqual([null, null, null]);
    expect(r.ok && routeLead(r.value)).toBe("book");
  });
});
