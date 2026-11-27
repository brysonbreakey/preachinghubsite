import { NextRequest, NextResponse } from "next/server";
import { waitUntil } from "@vercel/functions";
import { upsertChurchContact } from "@/lib/slicktext";
import { addChurchContact } from "@/lib/kit";
import { CALL_TAGS, churchTags, parseAttribution, parseStrategyLead, routeLead } from "@/lib/churchLead";
import { supabaseAdmin } from "@/lib/supabase";
import { hasMailServer, MIN_FILL_MS, overIpLimit } from "@/lib/leadGuard";
import { sendLeadEmail } from "@/lib/leadEmail";

// The 20-minute strategy call schedule, in Google's long form so it can be embedded.
// STRATEGY_BOOKING_URL overrides it.
const DEFAULT_BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1a4wYhW_fGhkBHXkZGJGl0G2tuXvqRtNg-zcbKLMYLRjJC292oAAl5snwT39mMDZkpECdp42Wk";
const EMAIL_LIMIT_PER_HOUR = 4;

const fail = (status: number, error: string, errors?: Record<string, string>) =>
  NextResponse.json({ error, ...(errors ? { errors } : {}) }, { status });

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return fail(400, "Something went wrong. Please try again.");

  // A bot that filled the hidden field gets a plain success and nothing is stored.
  if (typeof body.company_url === "string" && body.company_url.trim()) {
    return NextResponse.json({ ok: true, outcome: "nurture" });
  }
  if (typeof body.elapsedMs !== "number" || body.elapsedMs < MIN_FILL_MS) {
    return fail(400, "That was quick. Please check your answers and send it again.");
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (overIpLimit(ip)) return fail(429, "Too many tries. Please wait a few minutes.");

  const parsed = parseStrategyLead(body);
  if (!parsed.ok) return fail(400, "Please check the highlighted fields.", parsed.errors);
  const lead = parsed.value;
  const { name, email, phone } = lead;

  if (!(await hasMailServer(email))) {
    return fail(400, "Please check the highlighted fields.", { email: "That email address doesn't look like it can receive mail." });
  }

  const outcome = routeLead(lead);
  const attribution = parseAttribution(body.attribution);

  try {
    const db = supabaseAdmin();
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { data: recent } = await db.from("church_leads").select("id").eq("email", email).gte("created_at", since).limit(EMAIL_LIMIT_PER_HOUR);
    if ((recent?.length ?? 0) >= EMAIL_LIMIT_PER_HOUR) return fail(429, "We already have your details. We'll be in touch.");

    const { error } = await db.from("church_leads").insert({
      name,
      email,
      phone,
      church_name: lead.churchName,
      church_website: lead.churchWebsite || null,
      role: lead.role,
      preachers: lead.preachers,
      challenge: lead.challenge,
      investment: lead.investment,
      partnership: lead.partnership,
      outcome,
      ...attribution,
      posthog_distinct_id: typeof body.distinctId === "string" ? body.distinctId.slice(0, 200) : null,
    });
    if (error) throw error;
  } catch (err) {
    console.error("church-lead: could not save the lead", err);
    return fail(500, "Something went wrong on our end. Please try again, or email bryson@preachinghub.com.");
  }

  // Everyone who submits goes to Kit and SlickText (the form's fine print covers both). Never at the cost of the saved lead.
  try {
    await addChurchContact({ email, firstName: lead.firstName, lastName: lead.lastName, phone, church: lead.churchName, churchWebsite: lead.churchWebsite, tags: [...churchTags(lead.role), ...(CALL_TAGS[outcome] ? [CALL_TAGS[outcome]] : [])] });
  } catch (err) {
    console.error("church-lead: kit failed", err);
  }

  // Separate from Kit, so one failing can't skip the other; it never throws.
  waitUntil(upsertChurchContact({ phone, firstName: lead.firstName, lastName: lead.lastName, email }));

  // Attendance was asked at the /workshop opt-in, so it lives on that earlier row.
  waitUntil(
    sendLeadEmail(lead, outcome, attribution, async () => {
      const { data } = await supabaseAdmin().from("church_leads").select("attendance").eq("email", email).not("attendance", "is", null).order("created_at", { ascending: false }).limit(1);
      return data?.[0]?.attendance ?? null;
    }),
  );

  // The calendar link is only sent to people who qualified.
  const bookingUrl = outcome === "book" ? process.env.STRATEGY_BOOKING_URL || DEFAULT_BOOKING_URL : null;
  return NextResponse.json({ ok: true, outcome, bookingUrl });
}
