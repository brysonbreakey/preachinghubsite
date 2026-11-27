"use client";

import { useEffect, useRef, useState } from "react";
import posthog from "posthog-js";
import { distinctId, Field, readAttribution, Select, STYLES } from "@/components/churches/ChurchActions";
import { SmsConsentNotice } from "@/components/SmsConsentNotice";
import { ATTENDANCE, ROLES, splitName } from "@/lib/churchLead";
import { saveRememberedLead, WORKSHOP_LEAD_FLAG } from "@/lib/workshop";

const EMPTY = { name: "", email: "", phone: "", churchName: "", role: "", attendance: "", company_url: "" };
const STEP_1_BUTTON = "Watch the Free Workshop";

export function OptInForm() {
  const [values, setValues] = useState(EMPTY);
  const [step, setStep] = useState<1 | 2>(1);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const shownAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    shownAt.current = Date.now();
    readAttribution();
  }, []);

  // The card shrinks at step 2; on a phone that can leave it above the screen.
  useEffect(() => {
    if (step === 2) formRef.current?.scrollIntoView({ block: "nearest" });
  }, [step]);

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setErrors({});
    setFormError("");
    try {
      const res = await fetch("/api/workshop-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, step, leadId, attribution: readAttribution(), distinctId: distinctId(), elapsedMs: Date.now() - shownAt.current }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setErrors(data?.errors ?? {});
        setFormError(data?.error ?? "Something went wrong on our end. Please try again.");
        setSending(false);
        return;
      }
      if (step === 1) {
        posthog.capture("workshop_contact_saved");
        setLeadId(data.leadId);
        setStep(2);
        setSending(false);
        return;
      }
      posthog.capture("workshop_signup_submitted", { qualified: Boolean(data.qualified) });
      saveRememberedLead(window.localStorage, { ...values, ...splitName(values.name) });
      try {
        if (data.qualified) window.sessionStorage.setItem(WORKSHOP_LEAD_FLAG, "1");
      } catch {}
      // A full page load, so the Meta pixel on the next page runs.
      window.location.href = data.next;
    } catch {
      setFormError("We couldn't reach the server. Check your connection and try again.");
      setSending(false);
    }
  }

  return (
    <>
      <form ref={formRef} onSubmit={submit} noValidate className="ph-no-capture scroll-mt-6 space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/10 sm:p-8">
        {step === 1 ? (
          <>
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Leave this empty
                <input tabIndex={-1} autoComplete="off" value={values.company_url} onChange={set("company_url")} />
              </label>
            </div>
            <Field label="Name" error={errors.name}>
              {(p) => <input {...p} autoComplete="name" value={values.name} onChange={set("name")} required />}
            </Field>
            <Field label="Work email" error={errors.email}>
              {(p) => <input {...p} type="email" autoComplete="email" value={values.email} onChange={set("email")} required />}
            </Field>
            <Field label="Mobile phone" error={errors.phone}>
              {(p) => <input {...p} type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} required />}
            </Field>
          </>
        ) : (
          <>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#4F46E5]">Last step</p>
              <h2 className="mt-1 text-2xl font-extrabold leading-tight text-slate-900">Tell us about your church.</h2>
            </div>
            <Field label="Church name" error={errors.churchName}>
              {(p) => <input {...p} autoComplete="organization" value={values.churchName} onChange={set("churchName")} required />}
            </Field>
            <Field label="What is your role?" error={errors.role}>
              {(p) => <Select {...p} options={ROLES} value={values.role} onChange={set("role")} />}
            </Field>
            <Field label="Average weekly attendance" error={errors.attendance}>
              {(p) => <Select {...p} options={ATTENDANCE} value={values.attendance} onChange={set("attendance")} />}
            </Field>
          </>
        )}
        {formError && (
          <p role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {formError}
          </p>
        )}
        <button type="submit" disabled={sending} className={`${STYLES.primary} w-full disabled:opacity-60`}>
          {sending ? "One moment…" : step === 1 ? STEP_1_BUTTON : "Start Watching"}
        </button>
        <p className="text-center text-sm text-slate-500">
          A short workshop, under 20 minutes
          <br />
          (even faster at 1.5x speed)
        </p>
      </form>
      {step === 1 && <SmsConsentNotice buttonLabel={STEP_1_BUTTON} lead="We'll only email you about preaching. Unsubscribe any time." className="mt-4 px-2 text-center" />}
    </>
  );
}
