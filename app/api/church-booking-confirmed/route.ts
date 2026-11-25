import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { supabaseAdmin } from "@/lib/supabase";

// Called by the scheduling tool (or a Zapier step watching the strategy-session calendar) once a
// booking actually exists. This is the only place "churches_booking_confirmed" is recorded: the
// browser can't know whether someone finished booking inside the calendar.
// Auth: Authorization: Bearer $CHURCH_BOOKING_WEBHOOK_SECRET. Body: { "email": "..." }.

function authorized(req: NextRequest): boolean {
  const secret = process.env.CHURCH_BOOKING_WEBHOOK_SECRET;
  if (!secret) return false;
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  const wanted = Buffer.from(`Bearer ${secret}`);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

export async function POST(req: NextRequest) {
  if (!authorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email) return NextResponse.json({ error: "email required" }, { status: 400 });

  const db = supabaseAdmin();
  const { data: lead, error } = await db
    .from("church_leads")
    .select("id, booked_at, partnership, posthog_distinct_id")
    .eq("email", email)
    .eq("outcome", "book")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) {
    console.error("church-booking-confirmed: lookup failed", error);
    return NextResponse.json({ error: "lookup failed" }, { status: 500 });
  }
  if (!lead) return NextResponse.json({ ok: true, matched: false });
  if (lead.booked_at) return NextResponse.json({ ok: true, matched: true, alreadyRecorded: true });

  const { error: updateError } = await db.from("church_leads").update({ booked_at: new Date().toISOString() }).eq("id", lead.id);
  if (updateError) {
    console.error("church-booking-confirmed: update failed", updateError);
    return NextResponse.json({ error: "update failed" }, { status: 500 });
  }

  const key = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  if (key) {
    try {
      await fetch("https://us.i.posthog.com/capture/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: key,
          event: "churches_booking_confirmed",
          distinct_id: lead.posthog_distinct_id || lead.id,
          properties: { partnership: lead.partnership ?? "none" },
        }),
      });
    } catch (err) {
      console.error("church-booking-confirmed: analytics failed", err);
    }
  }
  return NextResponse.json({ ok: true, matched: true });
}
