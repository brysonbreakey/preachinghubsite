import { NextRequest, NextResponse } from "next/server";
import { waitUntil } from "@vercel/functions";
import { upsertChurchContact } from "@/lib/slicktext";
import { addChurchContact } from "@/lib/kit";
import { churchTags, parseAttribution, parseWorkshopSignup } from "@/lib/churchLead";
import { supabaseAdmin } from "@/lib/supabase";
import { hasMailServer, MIN_FILL_MS, overIpLimit } from "@/lib/leadGuard";

// The /workshop opt-in. Saved to church_leads with no outcome yet; booking adds its own row.
const NEXT = "/workshop/watch";

const fail = (status: number, error: string, errors?: Record<string, string>) =>
  NextResponse.json({ error, ...(errors ? { errors } : {}) }, { status });

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return fail(400, "Something went wrong. Please try again.");

  // A bot that filled the hidden field gets a plain success and nothing is stored.
  if (typeof body.company_url === "string" && body.company_url.trim()) {
    return NextResponse.json({ ok: true, next: NEXT, qualified: false });
  }
  if (typeof body.elapsedMs !== "number" || body.elapsedMs < MIN_FILL_MS) {
    return fail(400, "That was quick. Please check your answers and send it again.");
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (overIpLimit(ip)) return fail(429, "Too many tries. Please wait a few minutes.");

  const parsed = parseWorkshopSignup(body);
  if (!parsed.ok) return fail(400, "Please check the highlighted fields.", parsed.errors);
  const lead = parsed.value;

  if (!(await hasMailServer(lead.email))) {
    return fail(400, "Please check the highlighted fields.", { email: "That email address doesn't look like it can receive mail." });
  }

  try {
    const { error } = await supabaseAdmin().from("church_leads").insert({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      church_name: lead.churchName,
      role: lead.role,
      preachers: lead.preachers,
      ...parseAttribution(body.attribution),
      posthog_distinct_id: typeof body.distinctId === "string" ? body.distinctId.slice(0, 200) : null,
    });
    if (error) throw error;
  } catch (err) {
    console.error("workshop-signup: could not save the lead", err);
    return fail(500, "Something went wrong on our end. Please try again, or email support@preachinghub.com.");
  }

  try {
    await addChurchContact({ email: lead.email, firstName: lead.firstName, lastName: lead.lastName, phone: lead.phone, church: lead.churchName, tags: [...churchTags(lead.role), "church-workshop"] });
  } catch (err) {
    console.error("workshop-signup: kit failed", err);
  }
  waitUntil(upsertChurchContact({ phone: lead.phone, firstName: lead.firstName, lastName: lead.lastName, email: lead.email }));

  // Everyone gets the video; only church leaders count as a Meta lead.
  return NextResponse.json({ ok: true, next: NEXT, qualified: lead.role !== "individual" });
}
