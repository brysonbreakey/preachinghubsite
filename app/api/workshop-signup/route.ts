import { NextRequest, NextResponse } from "next/server";
import { waitUntil } from "@vercel/functions";
import { upsertChurchContact } from "@/lib/slicktext";
import { addChurchContact } from "@/lib/kit";
import { ATTENDANCE, churchTags, parseAttribution, parseWorkshopContact, parseWorkshopSignup } from "@/lib/churchLead";
import { supabaseAdmin } from "@/lib/supabase";
import { hasMailServer, MIN_FILL_MS, overIpLimit } from "@/lib/leadGuard";

// The /workshop opt-in, in two steps. Step 1 saves the contact (church_leads, no outcome; Kit tag
// "church-workshop-started"; SlickText). Step 2 adds the church details to that same row and tags
// "church-workshop". Booking adds its own row.
const NEXT = "/workshop/watch";

const fail = (status: number, error: string, errors?: Record<string, string>) =>
  NextResponse.json({ error, ...(errors ? { errors } : {}) }, { status });
const SAVE_FAILED = "Something went wrong on our end. Please try again, or email bryson@preachinghub.com.";

async function toKit(contact: Parameters<typeof addChurchContact>[0]) {
  try {
    await addChurchContact(contact);
  } catch (err) {
    console.error("workshop-signup: kit failed", err);
  }
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return fail(400, "Something went wrong. Please try again.");
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return body.step === 2 ? saveChurch(body, ip) : saveContact(body, ip);
}

async function saveContact(body: Record<string, unknown>, ip: string) {
  // A bot that filled the hidden field gets a plain success and nothing is stored.
  if (typeof body.company_url === "string" && body.company_url.trim()) {
    return NextResponse.json({ ok: true, leadId: null });
  }
  if (typeof body.elapsedMs !== "number" || body.elapsedMs < MIN_FILL_MS) {
    return fail(400, "That was quick. Please check your answers and send it again.");
  }
  if (overIpLimit(ip)) return fail(429, "Too many tries. Please wait a few minutes.");

  const parsed = parseWorkshopContact(body);
  if (!parsed.ok) return fail(400, "Please check the highlighted fields.", parsed.errors);
  const { name, email, phone, firstName, lastName } = parsed.value;

  if (!(await hasMailServer(email))) {
    return fail(400, "Please check the highlighted fields.", { email: "That email address doesn't look like it can receive mail." });
  }

  let leadId: string;
  try {
    const { data, error } = await supabaseAdmin()
      .from("church_leads")
      .insert({
        name,
        email,
        phone,
        ...parseAttribution(body.attribution),
        posthog_distinct_id: typeof body.distinctId === "string" ? body.distinctId.slice(0, 200) : null,
      })
      .select("id")
      .single();
    if (error) throw error;
    leadId = data.id;
  } catch (err) {
    console.error("workshop-signup: could not save the lead", err);
    return fail(500, SAVE_FAILED);
  }

  await toKit({ email, firstName, lastName, phone, tags: ["church-lead", "church-workshop-started"] });
  waitUntil(upsertChurchContact({ phone, firstName, lastName, email }));
  return NextResponse.json({ ok: true, leadId });
}

async function saveChurch(body: Record<string, unknown>, ip: string) {
  if (overIpLimit(ip)) return fail(429, "Too many tries. Please wait a few minutes.");
  const parsed = parseWorkshopSignup(body);
  if (!parsed.ok) return fail(400, "Please check the highlighted fields.", parsed.errors);
  const lead = parsed.value;
  const leadId = typeof body.leadId === "string" ? body.leadId : "";

  try {
    // Both the id from step 1 and its email must match, so only that row can change.
    const { data, error } = await supabaseAdmin()
      .from("church_leads")
      .update({ church_name: lead.churchName, role: lead.role, attendance: lead.attendance })
      .eq("id", leadId)
      .eq("email", lead.email)
      .select("id");
    if (error) throw error;
    if (!data?.length) throw new Error("no matching step 1 row");
  } catch (err) {
    console.error("workshop-signup: could not save the church details", err);
    return fail(500, SAVE_FAILED);
  }

  await toKit({ email: lead.email, firstName: lead.firstName, lastName: lead.lastName, phone: lead.phone, church: lead.churchName, churchSize: ATTENDANCE.find((a) => a.value === lead.attendance)!.label, tags: [...churchTags(lead.role), "church-workshop"] });

  // Everyone gets the video; only church leaders count as a Meta lead.
  return NextResponse.json({ ok: true, next: NEXT, qualified: lead.role !== "individual" });
}
