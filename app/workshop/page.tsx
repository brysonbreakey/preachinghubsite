import type { Metadata } from "next";
import { MetaPixel } from "@/components/MetaPixel";
import { SignupButton, SignupProvider } from "@/components/workshop/SignupFlow";
import { WorkshopFooter, WorkshopHeader } from "@/components/workshop/Chrome";
import { META_PIXEL_ID, WORKSHOP_DISCOVER, WORKSHOP_HEADLINE } from "@/lib/workshop";

// Where the church ads land. Not for search: /churches is the page to find.
export const metadata: Metadata = {
  title: { absolute: "Free Workshop for Lead Pastors | PreachingHub" },
  description: WORKSHOP_HEADLINE,
  robots: { index: false, follow: false },
};

const accent = "font-[family-name:var(--font-lora)] italic font-normal";

export default function Page() {
  const [before, after] = WORKSHOP_HEADLINE.split("trust");
  return (
    <SignupProvider>
      <div className="min-h-screen bg-[#faf8f4]">
        <MetaPixel pixelId={META_PIXEL_ID} />
        <WorkshopHeader />
        <main className="mx-auto max-w-3xl px-5 pt-6 pb-14 text-center sm:px-6 sm:pt-12 sm:pb-20">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4F46E5]">Free workshop for lead pastors</p>
          <h1 className="mb-6 text-4xl font-extrabold leading-[1.08] text-balance text-[#0f1530] sm:text-5xl">
            {before}
            <span className={`${accent} text-[#4F46E5]`}>trust</span>
            {after}
          </h1>
          <p className="mx-auto mb-5 max-w-2xl text-lg leading-relaxed text-slate-700 sm:text-xl">
            Walk away with a practical, five-step blueprint to create a preaching growth engine in your church—even if you&apos;re starting from scratch.
          </p>
          <p className="mb-6 font-semibold text-slate-900">Your preaching team is one step away.</p>
          <SignupButton className="w-full sm:w-auto" />
          <p className="mt-4 text-sm text-slate-500">A short workshop, under 20 minutes (even faster at 1.5x speed)</p>
        </main>
        <section className="bg-white px-5 py-14 text-center sm:px-6 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-10 text-2xl font-extrabold text-balance text-[#0f1530] sm:text-3xl">In this video, you&apos;ll discover how to…</h2>
            <ul className="mb-10 grid gap-4 text-left md:grid-cols-3">
              {WORKSHOP_DISCOVER.map((line) => (
                <li key={line} className="flex gap-3 rounded-2xl border border-slate-200 bg-[#faf8f4] p-5 leading-relaxed text-slate-700">
                  <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
                  {line}
                </li>
              ))}
            </ul>
            <SignupButton className="w-full sm:w-auto" />
          </div>
        </section>
        <WorkshopFooter />
      </div>
    </SignupProvider>
  );
}
