"use client";

// Everything interactive on /churches: the CTA buttons, the qualification / booking / training
// dialog and the mobile booking bar. Analytics events carry where a click happened and which
// partnership, never anything the person typed or answered.

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from "react";
import posthog from "posthog-js";
import { CHALLENGES, INVESTMENT, PREACHER_COUNTS, ROLES, UTM_KEYS, type Attribution, type Outcome } from "@/lib/churchLead";
import { PARTNERSHIPS, STARTING_PRICE, type PartnershipId } from "@/lib/churches";
import { SIGNUP_URL } from "@/lib/urls";

const TRAINING_URL = process.env.NEXT_PUBLIC_BLUEPRINT_TRAINING_URL || "";
const ATTRIBUTION_KEY = "ph_churches_attribution";

type View = "strategy" | "booking" | "nurture" | "individual" | "training" | "registered";

type Actions = {
  openStrategy: (location: string, partnership?: PartnershipId) => void;
  openTraining: (location: string) => void;
};
const Ctx = createContext<Actions | null>(null);
const useActions = () => {
  const actions = useContext(Ctx);
  if (!actions) throw new Error("ChurchActionsProvider missing");
  return actions;
};

/** First touch wins for the visit, so UTMs survive in-page navigation and reloads. */
function readAttribution(): Attribution {
  try {
    const saved = sessionStorage.getItem(ATTRIBUTION_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  const params = new URLSearchParams(window.location.search);
  const out: Attribution = {};
  for (const key of UTM_KEYS) {
    const v = params.get(key);
    if (v) out[key] = v;
  }
  if (document.referrer) out.referrer = document.referrer;
  out.landing_page = window.location.pathname;
  try {
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(out));
  } catch {}
  return out;
}

function distinctId(): string | undefined {
  try {
    return posthog.get_distinct_id();
  } catch {
    return undefined;
  }
}

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl font-bold text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]";
const STYLES = {
  primary: `${primaryBtn} cta-btn bg-[#4F46E5] hover:bg-[#4338CA] text-white px-7 py-4 text-base`,
  white: `${primaryBtn} cta-btn-white bg-white hover:bg-indigo-50 text-[#0f1530] px-7 py-4 text-base`,
  outline: `${primaryBtn} border border-slate-300 hover:border-slate-400 bg-white text-slate-800 px-7 py-4 text-base`,
  outlineDark: `${primaryBtn} border border-white/25 hover:bg-white/10 text-white px-7 py-4 text-base`,
} as const;

export function StrategyButton({
  children,
  location,
  partnership,
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  location: string;
  partnership?: PartnershipId;
  variant?: keyof typeof STYLES;
  className?: string;
}) {
  const { openStrategy } = useActions();
  return (
    <button type="button" onClick={() => openStrategy(location, partnership)} className={`${STYLES[variant]} ${className}`}>
      {children}
    </button>
  );
}

export function TrainingButton({ location, variant = "outline", className = "" }: { location: string; variant?: keyof typeof STYLES; className?: string }) {
  const { openTraining } = useActions();
  return (
    <button type="button" onClick={() => openTraining(location)} className={`${STYLES[variant]} ${className}`}>
      {TRAINING_URL ? "Watch the Free Preaching Team Blueprint Training" : "Get the Free Preaching Team Blueprint Training"}
    </button>
  );
}

export function ExploreLink({ className = "" }: { className?: string }) {
  return (
    <a
      href="#pricing"
      onClick={() => posthog.capture("churches_cta_clicked", { cta: "explore", location: "hero" })}
      className={`${STYLES.outline} ${className}`}
    >
      Explore Church Partnerships
    </a>
  );
}

// ─── Form pieces ─────────────────────────────────────────────────────────────

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/30 aria-[invalid=true]:border-red-500";

function Field({
  label,
  error,
  optional,
  children,
}: {
  label: string;
  error?: string;
  optional?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => React.ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-800">
        {label}
        {optional && <span className="font-normal text-slate-500"> (optional)</span>}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined, className: inputClass })}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

const Select = ({ options, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { options: readonly { value: string; label: string }[] }) => (
  <select {...props} required>
    <option value="" disabled>
      Choose one
    </option>
    {options.map((o) => (
      <option key={o.value} value={o.value}>
        {o.label}
      </option>
    ))}
  </select>
);

const EMPTY = { name: "", email: "", churchName: "", churchWebsite: "", role: "", preachers: "", challenge: "", investment: "", company_url: "" };

// ─── Provider + dialog ───────────────────────────────────────────────────────

export function ChurchActionsProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<View>("strategy");
  const [open, setOpen] = useState(false);
  const [partnership, setPartnership] = useState<PartnershipId | null>(null);
  // Answers live here, so closing the dialog by accident doesn't throw them away.
  const [values, setValues] = useState(EMPTY);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const [bookingUrl, setBookingUrl] = useState<string | null>(null);
  const openedAt = useRef(0);
  const started = useRef(false);
  const titleId = useId();

  useEffect(() => {
    readAttribution();
  }, []);

  const show = useCallback((next: View) => {
    setView(next);
    setErrors({});
    setFormError("");
    setOpen(true);
    openedAt.current ||= Date.now();
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const openStrategy = useCallback(
    (location: string, chosen?: PartnershipId) => {
      posthog.capture("churches_cta_clicked", { cta: "strategy_session", location, partnership: chosen ?? "none" });
      if (chosen) setPartnership(chosen);
      // Someone who already qualified goes straight back to the calendar.
      show(bookingUrl ? "booking" : "strategy");
    },
    [bookingUrl, show],
  );
  const openTraining = useCallback(
    (location: string) => {
      posthog.capture("churches_cta_clicked", { cta: "training", location });
      show("training");
    },
    [show],
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (open && view === "booking") posthog.capture("churches_booking_calendar_viewed", { partnership: partnership ?? "none", available: Boolean(bookingUrl) });
  }, [open, view, bookingUrl, partnership]);

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!started.current && view === "strategy") {
      started.current = true;
      posthog.capture("churches_form_started", { partnership: partnership ?? "none" });
    }
    setValues((v) => ({ ...v, [key]: e.target.value }));
  };

  async function submit(e: React.FormEvent, kind: "strategy" | "training") {
    e.preventDefault();
    setSending(true);
    setErrors({});
    setFormError("");
    try {
      const res = await fetch("/api/church-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          kind,
          partnership,
          consent,
          attribution: readAttribution(),
          distinctId: distinctId(),
          elapsedMs: Date.now() - openedAt.current,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setErrors(data?.errors ?? {});
        setFormError(data?.error ?? "Something went wrong on our end. Please try again.");
        return;
      }
      if (kind === "training") {
        posthog.capture("churches_training_registered");
        setView("registered");
        return;
      }
      const outcome = data.outcome as Outcome;
      posthog.capture("churches_form_submitted", { partnership: partnership ?? "none" });
      if (outcome === "book") {
        posthog.capture("churches_lead_qualified", { partnership: partnership ?? "none" });
        setBookingUrl(data.bookingUrl ?? null);
        setView("booking");
      } else {
        setView(outcome);
      }
    } catch {
      setFormError("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  const chosenName = PARTNERSHIPS.find((p) => p.id === partnership)?.name;
  const heading: Record<View, string> = {
    strategy: "Tell us a little about your church.",
    booking: "Let's build your preaching team development plan.",
    nurture: "Start with the free Preaching Team Blueprint.",
    individual: "Developing your own preaching? Start here.",
    training: "The free Preaching Team Blueprint training",
    registered: "You're registered.",
  };

  // The calendar embeds only from Google's full appointment-schedule address; short links open in a tab.
  const embed = bookingUrl && bookingUrl.startsWith("https://calendar.google.com/calendar/appointments/")
    ? `${bookingUrl}${bookingUrl.includes("?") ? "&" : "?"}gv=true`
    : null;

  const consentLine = (
    <p className="text-xs leading-relaxed text-slate-500">
      We use your details to respond to you. See our{" "}
      <a href="/privacy" target="_blank" className="underline underline-offset-2">
        Privacy Policy
      </a>
      .
    </p>
  );

  const honeypot = (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input tabIndex={-1} autoComplete="off" value={values.company_url} onChange={set("company_url")} />
      </label>
    </div>
  );

  const alert = formError && (
    <p role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
      {formError}
    </p>
  );

  return (
    <Ctx.Provider value={{ openStrategy, openTraining }}>
      {children}
      <MobileBar hidden={open} />
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        aria-labelledby={titleId}
        className="m-auto w-full max-w-xl max-h-[100dvh] sm:max-h-[90dvh] overflow-y-auto overscroll-contain rounded-none sm:rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-900/60 max-sm:h-[100dvh] max-sm:max-w-full"
      >
        <div className="sticky top-0 z-10 flex justify-end bg-white/95 px-3 pt-3">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="h-10 w-10 rounded-full text-2xl leading-none text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="ph-no-capture px-6 pb-8 sm:px-8">
          <h2 id={titleId} className="text-2xl font-extrabold text-slate-900 leading-tight">
            {heading[view]}
          </h2>

          {view === "strategy" && (
            <form onSubmit={(e) => submit(e, "strategy")} noValidate className="mt-2 space-y-4">
              <p className="text-slate-600">This helps us prepare for your strategy session and make our time together as valuable as possible.</p>
              {chosenName && <p className="text-sm font-semibold text-[#4F46E5]">Interested in: {chosenName}. You don&apos;t have to decide yet.</p>}
              {honeypot}
              <Field label="First and last name" error={errors.name}>
                {(p) => <input {...p} autoComplete="name" value={values.name} onChange={set("name")} required />}
              </Field>
              <Field label="Email address" error={errors.email}>
                {(p) => <input {...p} type="email" autoComplete="email" value={values.email} onChange={set("email")} required />}
              </Field>
              <Field label="Church name" error={errors.churchName}>
                {(p) => <input {...p} autoComplete="organization" value={values.churchName} onChange={set("churchName")} required />}
              </Field>
              <Field label="Church website" optional>
                {(p) => <input {...p} inputMode="url" autoComplete="url" value={values.churchWebsite} onChange={set("churchWebsite")} />}
              </Field>
              <Field label="What is your role?" error={errors.role}>
                {(p) => <Select {...p} options={ROLES} value={values.role} onChange={set("role")} />}
              </Field>
              <Field label="How many preachers are you currently developing or hoping to develop?" error={errors.preachers}>
                {(p) => <Select {...p} options={PREACHER_COUNTS} value={values.preachers} onChange={set("preachers")} />}
              </Field>
              <Field label="What's your biggest preaching development challenge?" error={errors.challenge}>
                {(p) => <Select {...p} options={CHALLENGES} value={values.challenge} onChange={set("challenge")} />}
              </Field>
              <fieldset aria-describedby={errors.investment ? "investment-error" : undefined}>
                <legend className="text-sm font-semibold text-slate-800">
                  Church partnerships start at ${STARTING_PRICE}/month. If we identify the right solution, is your church in a position to invest in preaching development?
                </legend>
                <div className="mt-2 space-y-2">
                  {INVESTMENT.map((o) => (
                    <label key={o.value} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 px-3.5 py-3 text-sm text-slate-700 has-[:checked]:border-[#4F46E5] has-[:checked]:bg-indigo-50">
                      <input type="radio" name="investment" value={o.value} checked={values.investment === o.value} onChange={set("investment")} className="mt-0.5 h-4 w-4 accent-[#4F46E5]" />
                      {o.label}
                    </label>
                  ))}
                </div>
                {errors.investment && (
                  <p id="investment-error" className="mt-1 text-sm text-red-600">
                    {errors.investment}
                  </p>
                )}
              </fieldset>
              <label className="flex items-start gap-3 text-sm text-slate-600">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#4F46E5]" />
                Email me preaching development resources from PreachingHub. Unsubscribe anytime.
              </label>
              {alert}
              <button type="submit" disabled={sending} className={`${STYLES.primary} w-full disabled:opacity-60`}>
                {sending ? "Saving your answers…" : "See Available Times"}
              </button>
              {consentLine}
            </form>
          )}

          {view === "booking" && (
            <div className="mt-4">
              <ul className="space-y-2 text-slate-700">
                {["20-minute strategy session", "Personalized 90-day development plan", "Practical recommendations for your church", "Discussion of partnership options, if appropriate"].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
              {embed ? (
                <iframe src={embed} title="Choose a strategy session time" className="mt-5 h-[560px] w-full rounded-xl border border-slate-200" />
              ) : bookingUrl ? (
                <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={`${STYLES.primary} mt-6 w-full`}>
                  Choose My Session Time
                </a>
              ) : (
                <p className="mt-5 rounded-xl bg-indigo-50 px-4 py-3.5 text-slate-800">We have your details. We&apos;ll email you at {values.email} to schedule your session.</p>
              )}
            </div>
          )}

          {(view === "training" || view === "nurture") && (
            <div className="mt-3 space-y-4">
              <p className="text-slate-600">
                {view === "nurture" ? "It's the best next step while you explore. " : ""}
                Learn the five essential components of a healthy preaching development system: People, Process, Practice, Progress and Partnership.
              </p>
              {TRAINING_URL && view === "nurture" ? (
                <a href={TRAINING_URL} className={`${STYLES.primary} w-full`}>
                  Watch the Training
                </a>
              ) : (
                <form onSubmit={(e) => submit(e, "training")} noValidate className="space-y-4">
                  {!TRAINING_URL && <p className="text-sm font-semibold text-slate-800">The video training is coming soon. Register and we&apos;ll email it to you when it&apos;s ready.</p>}
                  {honeypot}
                  <Field label="First and last name" error={errors.name}>
                    {(p) => <input {...p} autoComplete="name" value={values.name} onChange={set("name")} required />}
                  </Field>
                  <Field label="Email address" error={errors.email}>
                    {(p) => <input {...p} type="email" autoComplete="email" value={values.email} onChange={set("email")} required />}
                  </Field>
                  {alert}
                  <button type="submit" disabled={sending} className={`${STYLES.primary} w-full disabled:opacity-60`}>
                    {sending ? "Registering…" : "Send Me the Training"}
                  </button>
                  <p className="text-xs leading-relaxed text-slate-500">By registering you agree to get emails from PreachingHub. Unsubscribe anytime.</p>
                </form>
              )}
            </div>
          )}

          {view === "registered" && (
            <div className="mt-3 space-y-4">
              <p className="text-slate-600">{TRAINING_URL ? "Your training is ready." : `We'll email ${values.email} when the training is ready.`}</p>
              {TRAINING_URL && (
                <a href={TRAINING_URL} className={`${STYLES.primary} w-full`}>
                  Watch the Training
                </a>
              )}
            </div>
          )}

          {view === "individual" && (
            <div className="mt-3 space-y-4">
              <p className="text-slate-600">
                Church partnerships are built for leaders developing other preachers. For your own growth, PreachingHub gives you sermon preparation, rehearsal and coaching feedback on your own account.
              </p>
              <a href={SIGNUP_URL} className={`${STYLES.primary} w-full`}>
                Try PreachingHub Free
              </a>
              <a href="/pricing" className="block text-center text-sm font-semibold text-slate-600 underline underline-offset-2">
                See individual pricing
              </a>
            </div>
          )}
        </div>
      </dialog>
    </Ctx.Provider>
  );
}

/** A slim booking bar on phones, shown once the hero is behind you and hidden near the final CTA. */
function MobileBar({ hidden }: { hidden: boolean }) {
  const { openStrategy } = useActions();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const final = document.getElementById("final-cta");
      const nearEnd = final ? final.getBoundingClientRect().top < window.innerHeight : false;
      setShow(window.scrollY > 700 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show || hidden) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-2.5 backdrop-blur sm:hidden" style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}>
      <button type="button" onClick={() => openStrategy("mobile_bar")} className="w-full rounded-xl bg-[#4F46E5] py-3 text-sm font-bold text-white">
        Book a Free Strategy Session
      </button>
    </div>
  );
}
