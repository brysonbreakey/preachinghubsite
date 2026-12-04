"use client";

// What /challenge shows between runs: the challenge has ended, join the waitlist for the next one.
// The full challenge page (ChallengePage) is kept for the next run; switch app/challenge/page.tsx back.

import { useEffect, useState } from "react";
import Link from "next/link";
import posthog from "posthog-js";
import { PHLogo } from "@/components/Logo";
import { buildSignupUrl } from "@/lib/urls";
import type { PublicCohort } from "@/lib/challengeCohortCore";
import type { KickoffCalendar } from "@/lib/challengeRun";
import { ChallengeSignupModal } from "./ChallengeSignupModal";

export function ChallengeEnded({ cohort, calendar, fromChecklist }: { cohort: PublicCohort; calendar?: KickoffCalendar; fromChecklist: boolean }) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    posthog.capture("challenge_page_viewed", { phase: "ended", page: fromChecklist ? "challenge_from_checklist" : "challenge" });
  }, [fromChecklist]);

  return (
    <main className="flex min-h-screen flex-col bg-[#faf8f4] font-[family-name:var(--font-jakarta)] text-[#0F172A] antialiased">
      {modalOpen && <ChallengeSignupModal phase="closed" cohort={cohort} calendar={calendar} onClose={() => setModalOpen(false)} />}

      {fromChecklist && (
        <div className="border-b border-blue-100 bg-blue-50 px-6 py-3 text-center">
          <p className="text-sm text-blue-900 sm:text-base">
            🎉 Your checklist is on its way. Check your inbox (and spam folder) in a few minutes.
          </p>
          <a href="/downloads/pre-preaching-checklist.pdf" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-blue-700 underline underline-offset-2">
            Or open it now
          </a>
        </div>
      )}

      <header className="px-6 pt-8 text-center">
        <Link href="/" className="inline-block" aria-label="PreachingHub home">
          <PHLogo height={28} />
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-[#4F46E5]">7-Day Preaching Growth Challenge</p>
        <h1 className="mb-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          This challenge has <span className="font-[family-name:var(--font-lora)] font-normal italic text-[#4F46E5]">ended.</span>
        </h1>
        <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-600">
          Thank you to every preacher who showed up and did the work. Join the waitlist and you&apos;ll be the first to hear when we run it again.
        </p>
        <button
          type="button"
          onClick={() => {
            posthog.capture("challenge_cta_clicked", { location: "ended", phase: "ended", page: "challenge" });
            setModalOpen(true);
          }}
          className="w-full rounded-full bg-[#4F46E5] px-8 py-4 text-lg font-bold text-white shadow-lg shadow-indigo-200 transition-colors hover:bg-[#4338CA] sm:w-auto"
        >
          Join the Waitlist
        </button>
        <p className="mt-10 text-slate-600">
          Don&apos;t want to wait?{" "}
          <a href={buildSignupUrl("challenge_ended")} className="font-semibold text-[#4F46E5] underline underline-offset-2">
            Try PreachingHub free for 14 days
          </a>
        </p>
      </section>
    </main>
  );
}
