"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import posthog from "posthog-js";
import { distinctId, Field, readAttribution, Select, STYLES } from "@/components/churches/ChurchActions";
import { SmsConsentNotice } from "@/components/SmsConsentNotice";
import { PREACHER_COUNTS, ROLES } from "@/lib/churchLead";
import { saveRememberedLead, WORKSHOP_LEAD_FLAG } from "@/lib/workshop";

const EMPTY = { firstName: "", lastName: "", email: "", phone: "", churchName: "", role: "", preachers: "", company_url: "" };
const OPEN_LABEL = "Show Me the 5 Steps";
const STEP_1_BUTTON = "Next: About Your Church";

const Open = createContext<() => void>(() => {});

export function SignupButton({ className = "" }: { className?: string }) {
  const open = useContext(Open);
  return (
    <button type="button" onClick={open} className={`${STYLES.primary} ${className}`}>
      {OPEN_LABEL}
    </button>
  );
}

export function SignupProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Answers live here, so closing the dialog by accident doesn't throw them away.
  const [values, setValues] = useState(EMPTY);
  const [step, setStep] = useState<1 | 2>(1);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const openedAt = useRef(0);
  const titleId = useId();

  useEffect(() => {
    readAttribution();
  }, []);

  function open() {
    posthog.capture("workshop_signup_opened");
    openedAt.current ||= Date.now();
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }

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
        body: JSON.stringify({ ...values, step, leadId, attribution: readAttribution(), distinctId: distinctId(), elapsedMs: Date.now() - openedAt.current }),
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
    <Open.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-full max-w-lg max-h-[100dvh] sm:max-h-[90dvh] overflow-y-auto overscroll-contain rounded-none sm:rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-900/60 max-sm:h-[100dvh] max-sm:max-w-full"
      >
        <div className="sticky top-0 z-10 flex justify-end bg-white/95 px-3 pt-3">
          <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close" className="h-10 w-10 rounded-full text-2xl leading-none text-slate-500 hover:bg-slate-100">
            ×
          </button>
        </div>
        <form onSubmit={submit} noValidate className="ph-no-capture space-y-4 px-6 pb-8 sm:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#4F46E5]">Step {step} of 2</p>
            <h2 id={titleId} className="mt-1 text-2xl font-extrabold leading-tight text-slate-900">
              {step === 1 ? "Where should we send it?" : "Tell us about your church."}
            </h2>
          </div>
          {step === 1 ? (
            <>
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
            </>
          ) : (
            <>
              <Field label="Church name" error={errors.churchName}>
                {(p) => <input {...p} autoComplete="organization" value={values.churchName} onChange={set("churchName")} required />}
              </Field>
              <Field label="What is your role?" error={errors.role}>
                {(p) => <Select {...p} options={ROLES} value={values.role} onChange={set("role")} />}
              </Field>
              <Field label="How many preachers are you developing or hoping to develop?" error={errors.preachers}>
                {(p) => <Select {...p} options={PREACHER_COUNTS} value={values.preachers} onChange={set("preachers")} />}
              </Field>
            </>
          )}
          {formError && (
            <p role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {formError}
            </p>
          )}
          <button type="submit" disabled={sending} className={`${STYLES.primary} w-full disabled:opacity-60`}>
            {sending ? "One moment…" : step === 1 ? STEP_1_BUTTON : OPEN_LABEL}
          </button>
          {step === 1 && <SmsConsentNotice buttonLabel={STEP_1_BUTTON} lead="We'll only email you about preaching. Unsubscribe any time." className="text-center" />}
        </form>
      </dialog>
    </Open.Provider>
  );
}
