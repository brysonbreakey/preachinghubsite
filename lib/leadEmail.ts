// Emails the founder a summary each time someone fills in the strategy session form.
// Sent through Resend's API; without RESEND_API_KEY it logs and does nothing.
import { ATTENDANCE, CHALLENGES, INVESTMENT, PREACHER_COUNTS, ROLES, type Attribution, type Outcome, type StrategyLead } from "@/lib/churchLead";

const TO = "bryson@preachinghub.com";
const FROM = "PreachingHub <noreply@preachinghub.com>";

const label = (options: readonly { value: string; label: string }[], value: string | null | undefined) =>
  options.find((o) => o.value === value)?.label;

const STATUS: Record<Outcome, string> = {
  book: "Qualified: shown the calendar (check it for whether they picked a time)",
  nurture: "Not ready to invest: not shown the calendar",
  individual: "Individual preacher: not shown the calendar",
};

export function leadSummary(lead: StrategyLead, outcome: Outcome, attribution: Attribution, attendance?: string | null) {
  const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
  const rows: [string, string | null | undefined][] = [
    ["Status", STATUS[outcome]],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Church", lead.churchName],
    ["Website", lead.churchWebsite],
    ["Weekly attendance", label(ATTENDANCE, attendance)],
    ["Role", label(ROLES, lead.role)],
    ["Preachers developing", label(PREACHER_COUNTS, lead.preachers)],
    ["Biggest challenge", label(CHALLENGES, lead.challenge)],
    ["Ready to invest", label(INVESTMENT, lead.investment)],
    ["Interested in", lead.partnership],
    ["Came in on", attribution.landing_page],
    ["Ad source", [attribution.utm_source, attribution.utm_campaign, attribution.utm_content].filter(Boolean).join(" / ")],
  ];
  return {
    subject: oneLine(`${outcome === "book" ? "New call lead" : "Church form"}: ${lead.name}, ${lead.churchName}`),
    text: rows.map(([k, v]) => `${k}: ${v ? oneLine(v) : "—"}`).join("\n"),
  };
}

/** Never throws: a failed alert must not cost the lead their booking. */
export async function sendLeadEmail(lead: StrategyLead, outcome: Outcome, attribution: Attribution, findAttendance: () => Promise<string | null>): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("lead-email: RESEND_API_KEY is not set, no alert sent");
    return;
  }
  try {
    const attendance = await findAttendance().catch(() => null);
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [TO], reply_to: lead.email, ...leadSummary(lead, outcome, attribution, attendance) }),
    });
    if (!res.ok) console.error("lead-email: Resend refused it", res.status, await res.text());
  } catch (err) {
    console.error("lead-email: could not send", err);
  }
}
