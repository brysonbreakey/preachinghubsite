// Qualification form for /churches: options, validation and routing. Shared by the form (client)
// and /api/church-lead (server), so both agree on what is allowed.

export const ROLES = [
  { value: "lead_pastor", label: "Lead/Senior Pastor" },
  { value: "executive_pastor", label: "Executive Pastor" },
  { value: "associate_pastor", label: "Associate/Campus Pastor" },
  { value: "youth_pastor", label: "Youth/Young Adults Pastor" },
  { value: "ministry_leader", label: "Other Ministry Leader" },
  { value: "individual", label: "Individual Preacher" },
] as const;

/** Kit tags for a submission: "church-lead" for everyone, plus one for the pastoral roles. */
const ROLE_TAGS: Partial<Record<(typeof ROLES)[number]["value"], string>> = {
  lead_pastor: "lead-pastor",
  executive_pastor: "exec-pastor",
  associate_pastor: "associate-pastor",
  youth_pastor: "youth-pastor",
};
export function churchTags(role: (typeof ROLES)[number]["value"]): string[] {
  const tag = ROLE_TAGS[role];
  return tag ? ["church-lead", tag] : ["church-lead"];
}

export const PREACHER_COUNTS = [
  { value: "none", label: "None yet" },
  { value: "1-2", label: "1–2" },
  { value: "3-5", label: "3–5" },
  { value: "6-10", label: "6–10" },
  { value: "11+", label: "11+" },
] as const;

/** Asked at the /workshop opt-in. */
export const ATTENDANCE = [
  { value: "under-100", label: "Under 100" },
  { value: "100-249", label: "100–249" },
  { value: "250-499", label: "250–499" },
  { value: "500-999", label: "500–999" },
  { value: "1000+", label: "1,000+" },
] as const;

export const CHALLENGES = [
  { value: "finding", label: "Finding and developing emerging preachers" },
  { value: "standards", label: "Establishing consistent sermon preparation standards" },
  { value: "opportunities", label: "Creating more preaching opportunities" },
  { value: "feedback", label: "Providing effective sermon feedback" },
  { value: "time", label: "Finding time to coach my team" },
  { value: "other", label: "Other" },
] as const;

export const INVESTMENT = [
  { value: "ready", label: "Yes, we're ready to invest." },
  { value: "potentially", label: "Potentially, but I'll need to discuss it with our leadership." },
  { value: "not_now", label: "Not right now; I'm primarily exploring free resources." },
] as const;

export const PARTNERSHIP_IDS = ["develop", "equip", "partner"] as const;

export type Outcome = "book" | "nurture" | "individual";

export type StrategyAnswers = {
  role: (typeof ROLES)[number]["value"];
  preachers: (typeof PREACHER_COUNTS)[number]["value"];
  challenge: (typeof CHALLENGES)[number]["value"];
  investment: (typeof INVESTMENT)[number]["value"];
};

/** Kit tag for what happened with the booking form. Neither means they actually picked a time. */
export const CALL_TAGS: Partial<Record<Outcome, string>> = { book: "church-call-requested", nurture: "church-call-not-ready" };

/**
 * Individual preachers go to the individual offering. Anyone only looking for free resources goes
 * to a thank-you. Everyone else books: church size, "none yet" and not being the final decision
 * maker never disqualify.
 */
export function routeLead({ role, investment }: Pick<StrategyAnswers, "role" | "investment">): Outcome {
  if (role === "individual") return "individual";
  if (investment === "not_now") return "nurture";
  return "book";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type Attribution = Partial<Record<(typeof UTM_KEYS)[number], string>> & {
  referrer?: string;
  landing_page?: string;
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function parseAttribution(value: unknown): Attribution {
  const src = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const out: Attribution = {};
  for (const key of [...UTM_KEYS, "referrer", "landing_page"] as const) {
    const v = clean(src[key], 300);
    if (v) out[key] = v;
  }
  return out;
}

export type Contact = { firstName: string; lastName: string; name: string; email: string; phone: string };
export type StrategyLead = Contact &
  StrategyAnswers & { churchName: string; churchWebsite: string; partnership: string | null };

export type Parsed<T> = { ok: true; value: T } | { ok: false; errors: Record<string, string> };

function parseContactFields(body: Record<string, unknown>) {
  const firstName = clean(body.firstName, 60);
  const lastName = clean(body.lastName, 60);
  const email = clean(body.email, 200).toLowerCase();
  const phone = clean(body.phone, 30);
  const digits = phone.replace(/\D/g, "").length;
  const errors: Record<string, string> = {};
  if (!firstName) errors.firstName = "Enter your first name.";
  if (!lastName) errors.lastName = "Enter your last name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (digits < 7 || digits > 15 || /[^\d\s()+.\-]/.test(phone)) errors.phone = "Enter a valid mobile number.";
  return { contact: { firstName, lastName, name: `${firstName} ${lastName}`, email, phone }, errors };
}

const pick = <T extends string>(options: readonly { value: T }[], v: unknown): T | null =>
  options.find((o) => o.value === v)?.value ?? null;

export function parseStrategyLead(body: Record<string, unknown>): Parsed<StrategyLead> {
  const { contact, errors } = parseContactFields(body);
  const churchName = clean(body.churchName, 200);
  const churchWebsite = clean(body.churchWebsite, 300);
  const role = pick(ROLES, body.role);
  const preachers = pick(PREACHER_COUNTS, body.preachers);
  const challenge = pick(CHALLENGES, body.challenge);
  const investment = pick(INVESTMENT, body.investment);
  const partnership = PARTNERSHIP_IDS.find((p) => p === body.partnership) ?? null;

  if (!churchName) errors.churchName = "Enter your church's name.";
  if (!role) errors.role = "Choose your role.";
  if (!preachers) errors.preachers = "Choose how many preachers.";
  if (!challenge) errors.challenge = "Choose your biggest challenge.";
  if (!investment) errors.investment = "Choose the option that fits.";
  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    value: {
      ...contact,
      churchName,
      churchWebsite,
      partnership,
      role: role!,
      preachers: preachers!,
      challenge: challenge!,
      investment: investment!,
    },
  };
}

/** The /workshop opt-in: contact details plus what's needed to qualify. The rest is asked at booking. */
export type WorkshopSignup = Contact & Pick<StrategyAnswers, "role"> & { churchName: string; attendance: (typeof ATTENDANCE)[number]["value"] };

/** One "Name" field: the first word is the first name, the rest is the last name. */
export function splitName(name: string): { firstName: string; lastName: string } {
  const [firstName = "", ...rest] = name.trim().split(/\s+/);
  return { firstName, lastName: rest.join(" ") };
}

/** The workshop form sends one name; split it, and ask for both halves in one message. */
function parseNamedContact(body: Record<string, unknown>) {
  const { contact, errors } = parseContactFields({ ...body, ...splitName(clean(body.name, 120)) });
  if (errors.firstName || errors.lastName) {
    delete errors.firstName;
    delete errors.lastName;
    return { contact, errors: { name: "Enter your first and last name.", ...errors } as Record<string, string> };
  }
  return { contact, errors };
}

/** Step 1 of the opt-in, saved on its own so it's kept even if they stop there. */
export function parseWorkshopContact(body: Record<string, unknown>): Parsed<Contact> {
  const { contact, errors } = parseNamedContact(body);
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: contact };
}

export function parseWorkshopSignup(body: Record<string, unknown>): Parsed<WorkshopSignup> {
  const { contact, errors } = parseNamedContact(body);
  const churchName = clean(body.churchName, 200);
  const role = pick(ROLES, body.role);
  const attendance = pick(ATTENDANCE, body.attendance);
  if (!churchName) errors.churchName = "Enter your church's name.";
  if (!role) errors.role = "Choose your role.";
  if (!attendance) errors.attendance = "Choose your weekly attendance.";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { ...contact, churchName, role: role!, attendance: attendance! } };
}
