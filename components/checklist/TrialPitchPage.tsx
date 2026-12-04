"use client";

import Image from "next/image";
import { useEffect } from "react";
import posthog from "posthog-js";
import { Icon } from "@/components/Icon";
import { PHMark } from "@/components/Logo";
import { TRIAL_CTA_LABEL, TrialDisclosure } from "@/components/TrialDisclosure";
import { CHURCHES_TESTIMONIALS } from "@/lib/testimonials";
import { buildSignupUrl } from "@/lib/urls";

// /checklist/thank-you: the checklist is on its way, and the next step is the 14-day trial.
// Same look as the challenge page (components/challenge/ChallengePage.tsx). Built on the value
// equation: a big outcome (a sermon you know is ready), proof it works (real reports, real
// preachers), fast (feedback before Sunday) and easy (upload what you already have).

const H = "font-[family-name:var(--font-inter)] tracking-[-0.04em]";
const SERIF = "font-[family-name:var(--font-lora)]";
const SHADOW_PREMIUM = "shadow-[0_10px_40px_-10px_rgba(15,23,42,0.05),0_2px_10px_-2px_rgba(15,23,42,0.02)]";
const CTA = "inline-flex items-center gap-3 bg-[#4F46E5] text-white px-10 sm:px-12 py-5 rounded-full font-black text-sm shadow-[0_20px_50px_-12px_rgba(79,70,229,0.1)] hover:-translate-y-1 transition-all uppercase tracking-widest [color:#fff]";
const SIGNUP_HREF = buildSignupUrl("checklist_thank_you");

type Benefit = { icon: string | string[] | null; title: string; body: string; result: string };
const BENEFITS: Benefit[] = [
  {
    icon: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8", "M16 17H8"],
    title: "A coaching report on every sermon",
    body: "Upload a sermon, a practice run or your notes. Get a written report across seven areas of preaching: what's working, how to grow, and your top coaching priority.",
    result: "Know exactly what to work on next.",
  },
  {
    icon: ["M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z", "M5.5 11a6.5 6.5 0 0 0 13 0", "M12 17.5V21"],
    title: "A voice memo from your coach",
    body: "After every report, a short audio message with your biggest win, the one thing to change, and how to change it. Listen on the drive home.",
    result: "One clear next step, not twenty notes.",
  },
  {
    icon: ["M22 12h-4l-3 9L9 3l-3 9H2"],
    title: "Delivery feedback",
    body: "Pace, volume, tone and filler words with a pacing chart, plus body language and facial expressions when you upload video.",
    result: "Hear and see what your church hears and sees.",
  },
  {
    icon: null,
    title: "Sermon Builder and Pulpit Mode",
    body: "A step-by-step prep process from text to pulpit, a research library, and a clean way to preach from your notes on Sunday.",
    result: "Prepare the same proven way every week.",
  },
  {
    icon: ["M3 3v18h18", "M7 15l4-4 3 3 5-6"],
    title: "Preaching DNA",
    body: "A portrait of your preaching built from patterns across every sermon you submit, so you can see your strengths and your growth over time.",
    result: "Watch yourself get better.",
  },
  {
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M12 6v6l4 2"],
    title: "Unlimited, whenever you need it",
    body: "Submit as many sermons as you preach. Sunday mornings, youth nights, small groups, practice runs on Tuesday afternoon.",
    result: "Feedback every week, not once a year.",
  },
];

const STEPS = [
  { title: "Start your free trial", body: "Create your account in about a minute. Nothing is charged for 14 days." },
  { title: "Upload what you already have", body: "A recording, a YouTube link, a video, or just paste your notes. No new process to learn." },
  { title: "Fix one thing before Sunday", body: "Read your report, listen to your voice memo, and walk into the pulpit knowing your message is ready." },
];

const FAQ: [string, string][] = [
  ["Why do you ask for a card?", "So you keep your sermons, reports and Preaching DNA without interruption if you decide to stay. Nothing is charged today. After 14 days it's $49/month, unless you cancel."],
  ["How do I cancel?", "From your account, any time. Cancel before your 14 days are up and you pay nothing."],
  ["What can I submit?", "Audio, video, a YouTube link, or your written notes, outline or manuscript. You can get feedback on a practice run before you preach and on the sermon after."],
  ["Will it change how I sound?", "No. You stay the preacher. The feedback helps you say what you already mean more clearly and with more impact, in your own voice."],
  ["I don't preach every week. Is it still worth it?", "Yes. Use it on every message you do preach, and on practice runs in between. Most growth happens in the preparation, not just on Sunday."],
];

function Check() {
  return (
    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white [color:#fff]">
      <Icon d="M20 6L9 17l-5-5" size={16} strokeWidth={3} />
    </span>
  );
}

export function TrialPitchPage() {
  useEffect(() => {
    posthog.capture("trial_pitch_viewed", { page: "checklist_thank_you" });
  }, []);

  const cta = (location: string, className = CTA) => (
    <a href={SIGNUP_HREF} onClick={() => posthog.capture("trial_pitch_cta_clicked", { location, page: "checklist_thank_you" })} className={className}>
      {TRIAL_CTA_LABEL}
    </a>
  );

  const [lead, ...others] = CHURCHES_TESTIMONIALS;

  return (
    <main className="font-[family-name:var(--font-jakarta)] bg-white text-[#0F172A] overflow-x-hidden antialiased">
      <style>{`@keyframes acc-fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } } .acc-fade-in { animation: acc-fade-in 0.8s ease-out; }`}</style>

      {/* The checklist is on its way. */}
      <div className="bg-blue-50 border-b border-blue-100 py-3 px-6 text-center">
        <p className="text-sm sm:text-base text-blue-900">🎉 Your checklist is on its way. Check your inbox (and spam folder) in a few minutes.</p>
        {/* Opens in a new tab so this page stays open behind it. */}
        <a
          href="/downloads/pre-preaching-checklist.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => posthog.capture("checklist_pdf_opened", { page: "checklist_thank_you", variant: "trial" })}
          className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border-2 border-[#3760ad] bg-white px-4 py-1.5 text-sm font-semibold text-[#3760ad] shadow-sm hover:bg-blue-100 transition-colors"
        >
          <Icon d={["M12 3v12", "m7 10 5 5 5-5", "M5 21h14"]} size={16} strokeWidth={2.2} />
          Get your checklist now (PDF)
        </a>
      </div>

      {/* Hero */}
      <header className="acc-fade-in max-w-5xl mx-auto px-6 sm:px-8 pt-12 md:pt-16 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-100 bg-emerald-50 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700 mb-8">
          14-day free trial
        </div>
        <p className={`mx-auto mb-4 max-w-2xl text-2xl md:text-3xl font-black leading-tight text-[#0F172A] ${H}`}>
          The checklist gets you ready for <span className={`text-[#4F46E5] italic ${SERIF}`}>this Sunday.</span>
        </p>
        <h1 className={`mx-auto mb-8 max-w-4xl text-balance text-4xl md:text-6xl font-black leading-[1.05] text-[#0F172A] ${H}`}>
          PreachingHub helps you get <span className={`text-[#4F46E5] italic ${SERIF}`}>better</span> every Sunday.
        </h1>
        <p className="mx-auto mb-12 max-w-2xl text-lg md:text-xl text-[#64748B] leading-relaxed font-medium">
          Get expert-trained coaching on every sermon, before you preach and after. Know what&apos;s working, what to fix, and walk into the pulpit confident your message is ready.
        </p>
        <div className="flex flex-col items-center gap-4">
          {cta("hero")}
          <TrialDisclosure stacked className="text-xs sm:text-sm font-bold text-gray-500" />
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {[
            ["14 days", "to try everything, free"],
            ["7 areas", "of preaching coached on every sermon"],
            ["Unlimited", "sermons, practice runs and notes"],
          ].map(([big, small]) => (
            <div key={big} className={`rounded-2xl border border-gray-100 bg-white px-6 py-6 ${SHADOW_PREMIUM}`}>
              <p className={`text-3xl font-black ${big === "14 days" ? "text-emerald-500" : "text-[#4F46E5]"} ${H}`}>{big}</p>
              <p className="mt-1 text-sm font-bold text-[#64748B]">{small}</p>
            </div>
          ))}
        </div>
      </header>

      {/* The problem */}
      <section className="bg-[#F8FAFC] py-24 border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 text-center space-y-6">
          <h2 className={`text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight leading-[1.05] ${H}`}>
            &ldquo;Good sermon, pastor&rdquo; <span className={`text-[#4F46E5] italic ${SERIF}`}>isn&apos;t feedback.</span>
          </h2>
          <p className="text-lg text-[#64748B] font-medium leading-relaxed">
            Most preachers get honest, specific feedback once a year, if ever. So you guess. Was the main point clear? Did the illustration land? Did you rush the ending again? PreachingHub answers those questions every week, in time to do something about it.
          </p>
        </div>
      </section>

      {/* What you get */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <h2 className={`text-4xl sm:text-5xl font-black text-[#0F172A] tracking-tight leading-[1.05] ${H}`}>
              A preaching coach, <span className={`text-[#4F46E5] italic ${SERIF}`}>every week.</span>
            </h2>
            <p className="text-lg text-[#64748B] font-medium leading-relaxed">Everything is included in your free trial.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BENEFITS.map((b) => (
              <div key={b.title} className={`bg-white rounded-[2.5rem] border border-gray-200 p-8 sm:p-10 space-y-5 ${SHADOW_PREMIUM}`}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-[#4F46E5]">
                  {b.icon ? <Icon d={b.icon} size={22} strokeWidth={2} /> : <PHMark size={22} color="#4F46E5" />}
                </span>
                <h3 className={`text-2xl font-black text-[#0F172A] leading-tight ${H}`}>{b.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed font-medium">{b.body}</p>
                <p className={`text-xl text-[#4F46E5] italic leading-snug ${SERIF}`}>{b.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A real report */}
      <section className="bg-[#F8FAFC] py-28 border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-10 text-center">
          <h2 className={`text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight leading-[1.05] ${H}`}>
            See what you&apos;ll <span className={`text-[#4F46E5] italic ${SERIF}`}>get back.</span>
          </h2>
          <figure>
            <div className={`overflow-hidden rounded-2xl border border-gray-200 bg-white text-left ${SHADOW_PREMIUM}`}>
              <div className="flex items-center gap-2 border-b border-gray-200 bg-white px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
                <span className="mx-auto rounded-md bg-gray-100 px-4 py-1 text-[11px] font-medium text-[#64748B]">app.preachinghub.com</span>
                <span className="w-[42px]" />
              </div>
              <div className="relative">
                <div className="max-h-[560px] overflow-y-auto overscroll-contain" tabIndex={0} aria-label="Sample coaching report, scrollable">
                  <Image
                    src="/images/sample-coaching-report-v5.jpg"
                    alt="A PreachingHub coaching report: an overall summary, strengths and growth areas across the sermon, and the biggest wins"
                    width={1800}
                    height={3889}
                    sizes="(min-width: 768px) 720px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/90 to-transparent" />
              </div>
            </div>
            <figcaption className="mt-4 text-xs font-bold uppercase tracking-widest text-[#64748B]">A sample coaching report (scroll to see more)</figcaption>
          </figure>
        </div>
      </section>

      {/* How it works */}
      <section className="py-28 max-w-4xl mx-auto px-6 sm:px-8 space-y-14">
        <h2 className={`text-center text-4xl sm:text-5xl font-black text-[#0F172A] tracking-tight leading-[1.05] ${H}`}>
          Better preaching in <span className={`text-[#4F46E5] italic ${SERIF}`}>three steps.</span>
        </h2>
        <ol className="space-y-6">
          {STEPS.map((step, i) => (
            <li key={step.title} className={`flex items-start gap-6 rounded-[2rem] border border-gray-200 bg-white p-7 sm:p-8 ${SHADOW_PREMIUM}`}>
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-xl font-black text-white [color:#fff] ${H}`}>{i + 1}</span>
              <div className="space-y-1">
                <h3 className={`text-xl font-black text-[#0F172A] ${H}`}>{step.title}</h3>
                <p className="text-[#64748B] text-sm font-medium leading-relaxed">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-col items-center gap-4 pt-4">
          {cta("how_it_works")}
          <TrialDisclosure stacked className="text-xs sm:text-sm font-bold text-gray-500 text-center" />
        </div>
      </section>

      {/* Proof */}
      <section className="bg-[#F8FAFC] py-28 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-14">
          <div className="text-center space-y-8">
            <h2 className="text-sm font-black uppercase tracking-[0.25em] text-[#4F46E5]">Real Preachers. Real Growth.</h2>
            <p className={`text-xl md:text-2xl font-medium leading-relaxed text-[#0F172A] italic max-w-3xl mx-auto ${SERIF}`}>&ldquo;{lead.quote}&rdquo;</p>
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-16 h-16 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
                <Image src={lead.photo} alt={lead.name} fill sizes="64px" className="object-cover" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-black text-[#0F172A] uppercase tracking-widest">{lead.name}</p>
                <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest">{lead.role}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((t) => (
              <figure key={t.name} className={`flex flex-col rounded-[2rem] border border-gray-200 bg-white p-7 ${SHADOW_PREMIUM}`}>
                <blockquote className={`mb-6 text-lg leading-snug text-[#0F172A] italic ${SERIF}`}>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 text-sm">
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                    <Image src={t.photo} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-black text-[#0F172A]">{t.name}</span>
                    <span className="text-xs font-bold text-[#64748B]">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Price */}
      <section className="py-28 px-6 sm:px-8">
        <div className={`max-w-xl mx-auto bg-white rounded-[2.5rem] border-2 border-[#4F46E5] p-8 sm:p-10 text-center space-y-5 ${SHADOW_PREMIUM}`}>
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#4F46E5]">PreachingHub</p>
          <p className={`text-5xl font-black text-[#0F172A] ${H}`}>
            $0 <span className="text-base font-bold text-[#64748B] tracking-normal">for 14 days</span>
          </p>
          <p className="text-[#64748B] text-sm leading-relaxed font-medium">
            Then $49/month. That&apos;s about $12 a week for coaching on every sermon you preach.
          </p>
          <ul className="space-y-3 text-left">
            {["Unlimited coaching reports and voice memos", "Delivery and body language feedback", "Sermon Builder, Pulpit Mode and research library", "Preaching DNA that tracks your growth", "Cancel any time"].map((line) => (
              <li key={line} className="flex items-start gap-3 text-base font-medium text-[#0F172A]">
                <Check />
                {line}
              </li>
            ))}
          </ul>
          <div className="pt-2">{cta("price")}</div>
          <p className="text-xs font-bold text-[#94A3B8]">Credit card required. Cancel before day 14 and you pay nothing.</p>
        </div>
      </section>

      {/* Founder */}
      <section className="py-28 bg-[#F8FAFC] border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className={`relative w-48 h-48 rounded-[2rem] overflow-hidden shrink-0 bg-gray-200 ${SHADOW_PREMIUM}`}>
            <Image src="/images/founder/founder-sweater.jpg" alt="Bryson Breakey" fill sizes="192px" className="object-cover object-[50%_15%]" />
          </div>
          <div className="space-y-5 text-center md:text-left">
            <h2 className={`text-3xl font-black text-[#0F172A] tracking-tight ${H}`}>Built by a lead pastor</h2>
            <div className="space-y-4 text-[#64748B] font-medium leading-relaxed">
              <p>Bryson Breakey is a lead pastor in Nashville, TN, a preaching coach, and the founder of PreachingHub.</p>
              <p>
                For years he has watched faithful preachers plateau, not because they lacked calling or skill, but because nobody was giving them honest, specific feedback week after week. He built PreachingHub to give every preacher the kind of coaching he wishes they all had.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-28 max-w-4xl mx-auto px-6 sm:px-8 space-y-12">
        <h2 className={`text-3xl font-black text-center text-[#0F172A] uppercase tracking-widest ${H}`}>Questions</h2>
        <div className="space-y-1">
          {FAQ.map(([q, a]) => (
            <div key={q} className="py-6 border-b border-gray-100">
              <h3 className="font-bold text-[#0F172A] mb-2">{q}</h3>
              <p className="text-[#64748B] text-sm font-medium">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <footer className="bg-[#0F172A] text-white py-28 px-6 sm:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-10 relative z-10">
          <h2 className={`text-4xl md:text-6xl font-black tracking-tight leading-tight [color:#fff] ${H}`}>Know your sermon is ready before Sunday.</h2>
          <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-white/70">Try PreachingHub free for 14 days and get coached on your very next message.</p>
          <div className="flex flex-col items-center gap-4">
            {cta("final_cta", "inline-flex items-center gap-3 bg-white text-[#0F172A] px-8 sm:px-12 py-5 rounded-full font-black text-sm hover:-translate-y-1 transition-all uppercase tracking-widest")}
            <TrialDisclosure stacked className="text-xs font-bold text-white/50" />
          </div>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-[#4F46E5]/10 to-transparent pointer-events-none" aria-hidden="true" />
      </footer>
    </main>
  );
}
