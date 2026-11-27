import { describe, expect, it, vi } from "vitest";
import { fireWorkshopLead, readRememberedLead, saveRememberedLead, WORKSHOP_LEAD_FLAG } from "./workshop";

const store = () => {
  const data = new Map<string, string>();
  return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) };
};

describe("workshop funnel storage", () => {
  it("remembers only the opt-in answers", () => {
    const s = store();
    saveRememberedLead(s, { firstName: "Ann", email: "ann@church.org", company_url: "bot" });
    expect(readRememberedLead(s)).toEqual({ firstName: "Ann", email: "ann@church.org" });
  });

  it("fires Meta's Lead once", () => {
    const s = store();
    const fbq = vi.fn();
    s.setItem(WORKSHOP_LEAD_FLAG, "1");
    expect(fireWorkshopLead(s, fbq)).toBe(true);
    expect(fireWorkshopLead(s, fbq)).toBe(false);
    expect(fbq).toHaveBeenCalledTimes(1);
  });
});
