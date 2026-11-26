import Image from "next/image";
import { ChurchActionsProvider, StrategyButton } from "@/components/churches/ChurchActions";
import { EVERY_PARTNERSHIP, EXTRA_LICENSE_PRICE, FAQS, FOUNDING, GUARANTEE, PARTNERSHIPS, STARTING_PRICE, WHAT_YOU_GET } from "@/lib/churches";
import { CHURCHES_TESTIMONIALS } from "@/lib/testimonials";

// One offer, said plainly: the outcome, what you get, how it starts, what it costs. If a new
// section doesn't answer one of those, it probably doesn't belong here.

const H2 = "text-3xl sm:text-4xl font-extrabold leading-[1.12] text-balance text-[#0f1530]";
const accent = "font-[family-name:var(--font-lora)] italic font-normal";

function Section({ id, className = "", narrow = false, children }: { id?: string; className?: string; narrow?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-24 px-5 py-16 sm:px-6 sm:py-24 ${className}`}>
      <div className={`mx-auto ${narrow ? "max-w-3xl" : "max-w-5xl"}`}>{children}</div>
    </section>
  );
}

function Hero() {
  return (
    <section className="bg-[#faf8f4] px-5 pt-32 pb-16 text-center sm:px-6 sm:pt-40 sm:pb-20">
      <div className="mx-auto max-w-3xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4F46E5]">For lead pastors</p>
        <h1 className="mb-6 text-[2.6rem] font-extrabold leading-[1.05] text-balance text-[#0f1530] sm:text-6xl">
          Build a preaching team you can <span className={`${accent} text-[#4F46E5]`}>trust.</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-slate-700 sm:text-xl">
          We help you develop your youth pastor, young adult pastor and future preachers with a 90-day plan, monthly live training and an AI preaching coach. You don&apos;t have to become a full-time preaching coach.
        </p>
        <StrategyButton location="hero" className="w-full sm:w-auto">
          Book a Free Strategy Session
        </StrategyButton>
        <p className="mt-4 font-semibold text-slate-700">20 minutes. You get a 90-day plan for your team, even if you never partner with us.</p>
        <p className="mt-2 text-sm text-slate-500">
          From ${STARTING_PRICE}/month per church ·{" "}
          <a href="#pricing" className="font-semibold text-slate-700 underline underline-offset-2">
            See pricing
          </a>
        </p>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <Section narrow className="bg-white text-center">
      <h2 className={`${H2} mb-5`}>Take a Sunday off without worrying about the pulpit.</h2>
      <p className="text-lg leading-relaxed text-slate-600">
        Your youth pastor is ready for more. Your young adult pastor preaches often but rarely gets real feedback. Someone in your church keeps saying they feel called to preach. What you don&apos;t have is five extra hours a week to train them. The missing piece isn&apos;t talent. It&apos;s a system.
      </p>
    </Section>
  );
}

function WhatYouGet() {
  return (
    <Section className="bg-[#f3f4f8]">
      <h2 className={`${H2} mb-10 text-center`}>What your church gets</h2>
      <ol className="grid gap-5 md:grid-cols-2">
        {WHAT_YOU_GET.map((item, i) => (
          <li key={item.title} className="rounded-2xl border border-slate-200 bg-white p-7">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4F46E5] text-sm font-bold text-white">{i + 1}</span>
            <h3 className="mt-4 text-xl font-bold text-[#0f1530]">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{item.body}</p>
            <p className="mt-3 font-semibold text-[#4F46E5]">{item.solves}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-center text-slate-700">
        <strong>Want a coach in the room too?</strong>{" "}
        Equip and Partner add private coaching on your preachers&apos; real sermons.
      </p>
      <figure className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
        <Image
          src="/images/churches/sermon-workspace.jpg"
          alt="PreachingHub sermon workspace: the prep steps beside a sermon manuscript"
          width={1800}
          height={989}
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="h-auto w-full"
        />
      </figure>
    </Section>
  );
}

const STEPS = [
  { title: "Meet for 20 minutes", body: "Tell us who you're developing, whether that's a youth pastor, a campus pastor or a first-time preacher." },
  { title: "Get your plan", body: "A 90-day development plan for your team. It's yours whether or not you partner with us." },
  { title: "Watch your preachers start growing", body: "A preacher can get a first coaching report the day their account is set up. Then every month they practice, get feedback and get coached." },
];

const SAMPLE_PLAN = [
  { when: "Days 1–30", focus: "One clear main idea" },
  { when: "Days 31–60", focus: "Application that lands" },
  { when: "Days 61–90", focus: "A first Sunday morning message" },
];

const SHARE = [
  { title: "Your part", ours: false, items: ["Choose who you're developing", "Give them chances to preach", "Decide who's ready for more"] },
  { title: "Off your plate", ours: true, items: ["Building the development plan", "Teaching the monthly training", "Writing feedback on every sermon"] },
];

function HowItWorks() {
  return (
    <Section className="bg-white">
      <h2 className={`${H2} mb-10 text-center`}>How it works</h2>
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <ol className="space-y-7">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#4F46E5] text-sm font-bold text-[#4F46E5]">{i + 1}</span>
              <div>
                <h3 className="text-lg font-bold text-[#0f1530]">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <figure className="rounded-2xl border border-slate-200 bg-[#faf8f4] p-6 shadow-xl shadow-slate-900/10 sm:p-8">
          <p className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-900">Illustrative sample</p>
          <figcaption className="mt-3 text-xl font-extrabold tracking-tight text-[#0f1530]">90-day plan: your youth pastor</figcaption>
          <ul className="mt-5 space-y-4">
            {SAMPLE_PLAN.map((m) => (
              <li key={m.when} className="border-l-2 border-[#4F46E5] pl-4">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">{m.when}</p>
                <p className="font-semibold text-slate-900">{m.focus}</p>
              </li>
            ))}
          </ul>
        </figure>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {SHARE.map((side) => (
          <div key={side.title} className={`rounded-2xl p-6 ${side.ours ? "bg-indigo-50" : "border border-slate-200"}`}>
            <h3 className="text-lg font-bold text-[#0f1530]">{side.title}</h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              {side.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function CardList({ items }: { items: { title: string; detail: string }[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.title} className="flex gap-2.5 leading-snug">
          <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
          <span>
            <span className="block font-semibold text-slate-900">{item.title}</span>
            <span className="block text-sm text-slate-500">{item.detail}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Pricing() {
  return (
    <Section id="pricing" className="bg-[#faf8f4]">
      <h2 className={`${H2} text-center`}>Choose how much help you want</h2>
      <p className="mt-3 mb-12 text-center text-slate-600">Per church, billed monthly. No long-term contract.</p>
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {PARTNERSHIPS.map((p) => (
          <article key={p.id} aria-label={`${p.name} partnership`} className={`relative flex flex-col rounded-3xl bg-white p-7 ${p.recommended ? "border-2 border-[#4F46E5] shadow-2xl shadow-indigo-200/60" : "border border-slate-200"}`}>
            {p.recommended && <p className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white">Recommended</p>}
            <h3 className="text-lg font-extrabold uppercase tracking-wide text-[#0f1530]">{p.name}</h3>
            <p className="mt-1 text-slate-600">{p.tagline}</p>
            <p className="mt-5">
              <span className="text-5xl font-extrabold tracking-tight text-[#0f1530]">${p.price}</span>
              <span className="text-slate-500">/month</span>
            </p>
            <p className="mt-4 font-bold text-[#0f1530]">{p.preachers} preachers, plus you free</p>
            <p className="mt-1 text-sm leading-snug text-slate-500">{p.example}</p>
            {p.coaching.length > 0 && (
              <div className="mt-6 rounded-2xl bg-indigo-50 p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-[#4F46E5]">A real coach in your corner</p>
                <CardList items={p.coaching} />
              </div>
            )}
            <div className="mt-6 mb-8 px-1">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{p.coaching.length > 0 ? "Plus all of this" : "You get"}</p>
              <CardList items={EVERY_PARTNERSHIP} />
            </div>
            <StrategyButton location="pricing" partnership={p.id} variant={p.recommended ? "primary" : "outline"} className="mt-auto w-full">
              Explore {p.name}
            </StrategyButton>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Need more preachers? Add them for ${EXTRA_LICENSE_PRICE}/month each instead of the usual $49. Not sure which fits? We&apos;ll help you decide on the call.
      </p>
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border-2 border-[#0f1530] bg-white p-7">
          <h3 className="text-xl font-extrabold text-[#0f1530]">Our 90-day guarantee</h3>
          <p className="mt-3 leading-relaxed text-slate-700">{GUARANTEE}</p>
        </div>
        <div className="flex flex-col rounded-3xl bg-[#0f1530] p-7 text-white">
          <h3 className="text-xl font-extrabold">Become a founding church</h3>
          <p className="mt-3 mb-6 leading-relaxed text-slate-300">{FOUNDING}</p>
          <StrategyButton location="founding" variant="white" className="mt-auto w-full sm:w-auto sm:self-start">
            Apply as a Founding Church
          </StrategyButton>
        </div>
      </div>
    </Section>
  );
}

function Founder() {
  const quotes = CHURCHES_TESTIMONIALS.slice(0, 2);
  return (
    <Section className="bg-white">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-black">
          <Image src="/images/churches/founder-preaching.jpg" alt="Bryson Breakey preaching" width={1600} height={1141} sizes="(min-width: 1024px) 500px, 100vw" className="h-auto w-full" />
        </div>
        <figure>
          <h2 className={`${H2} mb-5`}>Built by a lead pastor.</h2>
          <blockquote className="text-lg leading-relaxed text-slate-600">
            &ldquo;I know the tension of wanting to develop other preachers while feeling responsible for what happens on Sunday. I built PreachingHub so you don&apos;t have to carry that development alone.&rdquo;
          </blockquote>
          <figcaption className="mt-4 font-semibold text-slate-900">Bryson Breakey, Founder</figcaption>
        </figure>
      </div>
      {quotes.length > 0 && (
        <div className="mt-14 grid gap-8 border-t border-slate-200 pt-10 sm:grid-cols-2">
          {quotes.map((t) => (
            <figure key={t.name}>
              <blockquote className={`${accent} text-lg leading-snug text-[#0f1530]`}>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 flex items-center gap-3 text-sm">
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                  <Image src={t.photo} alt="" fill sizes="40px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-semibold text-slate-900">{t.name}</span>
                  <span className="text-slate-500">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </Section>
  );
}

function Faq() {
  return (
    <Section narrow className="bg-[#f3f4f8]">
      <h2 className={`${H2} mb-8 text-center`}>Common questions</h2>
      <div className="divide-y divide-slate-300/60 border-y border-slate-300/60">
        {FAQS.map((f) => (
          <details key={f.q} className="group py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="text-2xl font-normal text-[#4F46E5] transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 leading-relaxed text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

function FinalCta() {
  return (
    <Section id="final-cta" narrow className="bg-[#0f1530] text-center text-white">
      <h2 className="mb-4 text-3xl font-extrabold leading-tight text-balance sm:text-4xl">Your next great preacher might be leading your youth ministry right now.</h2>
      <p className="mb-8 text-lg text-slate-300">Give us 20 minutes. You get a 90-day plan for your team, yours to keep whether or not you partner with us.</p>
      <StrategyButton location="final" variant="white" className="w-full sm:w-auto">
        Book a Free Strategy Session
      </StrategyButton>
    </Section>
  );
}

export function ChurchesPage() {
  return (
    <ChurchActionsProvider>
      <main>
        <Hero />
        <Problem />
        <WhatYouGet />
        <HowItWorks />
        <Pricing />
        <Founder />
        <Faq />
        <FinalCta />
      </main>
    </ChurchActionsProvider>
  );
}
