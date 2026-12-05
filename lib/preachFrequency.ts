// The qualifying question on the /checklist form: "How often do you preach?"
// Everyone goes to /checklist/thank-you (the 14-day trial pitch). Most weeks is tagged
// "regular-preacher" in Kit and gets the Meta Pixel there. The other answers carry
// ?preaches=less_often, which keeps the Pixel off, so the Pixel only tells Meta about people who
// preach most weeks.

export const PREACH_FREQUENCIES = [
  { value: "most_weeks", label: "Most weeks" },
  { value: "monthly", label: "About once a month" },
  { value: "occasionally", label: "Occasionally" },
] as const;

export type PreachFrequency = (typeof PREACH_FREQUENCIES)[number]["value"];

/** The answer if it is one of the three, otherwise null (no answer, or something else). */
export function parsePreachFrequency(value: unknown): PreachFrequency | null {
  return PREACH_FREQUENCIES.some((f) => f.value === value) ? (value as PreachFrequency) : null;
}

export const LESS_OFTEN_PAGE = "/checklist/thank-you?preaches=less_often";

/** Where to send them after the form. No answer keeps the old behavior (the thank-you page). */
export function nextPageFor(frequency: PreachFrequency | null): string {
  return frequency === "monthly" || frequency === "occasionally" ? LESS_OFTEN_PAGE : "/checklist/thank-you";
}
