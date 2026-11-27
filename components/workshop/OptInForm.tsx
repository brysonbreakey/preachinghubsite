"use client";

import { useEffect, useRef, useState } from "react";
import posthog from "posthog-js";
import { distinctId, Field, readAttribution, Select, STYLES } from "@/components/churches/ChurchActions";
import { SmsConsentNotice } from "@/components/SmsConsentNotice";
import { PREACHER_COUNTS, ROLES } from "@/lib/churchLead";
import { saveRememberedLead, WORKSHOP_LEAD_FLAG } from "@/lib/workshop";

const EMPTY = { firstName: "", lastName: "", email: "", phone: "", churchName: "", role: "", preachers: "", company_url: "" };
const BUTTON = "Watch the Free Workshop";

export function OptInForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const shownAt = useRef(0);

  useEffect(() => {
    shownAt.current = Date.now();
    readAttribution();
  }, []);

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
        body: JSON.stringify({ ...values, attribution: readAttribution(), distinctId: distinctId(), elapsedMs: Date.now() - shownAt.current }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setErrors(data?.errors ?? {});
        setFormError(data?.error ?? "Something went wrong on our end. Please try again.");
        setSending(false);
        return;
      }
      posthog.capture("workshop_signup_submitted", { qualified: Boolean(data.qualified) });
      saveRememberedLead(window.localStorage, values);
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
      <form onSubmit={submit} noValidate className="ph-no-capture space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/10 sm:p-8">
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Leave this empty
            <input tabIndex={-1} autoComplete="off" value={values.company_url} onChange={set("company_url")} />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" error={errors.firstName}>
            {(p) => <input {...p} autoComplete="given-name" value={values.firstName} onChange={set("firstName")} required />}
          </Field>
          <Field label="Last name" error={errors.lastName}>
            {(p) => <input {...p} autoComplete="family-name" value={values.lastName} onChange={set("lastName")} required />}
          </Field>
        </div>
        <Field label="Work email" error={errors.email}>
          {(p) => <input {...p} type="email" autoComplete="email" value={values.email} onChange={set("email")} required />}
        </Field>
        <Field label="Mobile phone" error={errors.phone}>
          {(p) => <input {...p} type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} required />}
        </Field>
        <Field label="Church name" error={errors.churchName}>
          {(p) => <input {...p} autoComplete="organization" value={values.churchName} onChange={set("churchName")} required />}
        </Field>
        <Field label="What is your role?" error={errors.role}>
          {(p) => <Select {...p} options={ROLES} value={values.role} onChange={set("role")} />}
        </Field>
        <Field label="How many preachers are you developing or hoping to develop?" error={errors.preachers}>
          {(p) => <Select {...p} options={PREACHER_COUNTS} value={values.preachers} onChange={set("preachers")} />}
        </Field>
        {formError && (
          <p role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {formError}
          </p>
        )}
        <button type="submit" disabled={sending} className={`${STYLES.primary} w-full disabled:opacity-60`}>
          {sending ? "One moment…" : BUTTON}
        </button>
      </form>
      <SmsConsentNotice buttonLabel={BUTTON} lead="We'll only email you about preaching. Unsubscribe any time." className="mt-4 px-2 text-center" />
    </>
  );
}
