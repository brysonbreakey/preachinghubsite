import type { Metadata } from "next";
import { MetaPixel } from "@/components/MetaPixel";
import { OptInForm } from "@/components/workshop/OptInForm";
import { WorkshopFooter, WorkshopHeader } from "@/components/workshop/Chrome";
import { META_PIXEL_ID, WORKSHOP_DISCOVER, WORKSHOP_HEADLINE } from "@/lib/workshop";

// Where the church ads land. Not for search: /churches is the page to find.
export const metadata: Metadata = {
  title: { absolute: "Free On-Demand Workshop | PreachingHub" },
  description: WORKSHOP_HEADLINE,
  robots: { index: false, follow: false },
};

const accent = "font-[family-name:var(--font-lora)] italic font-normal";

export default function Page() {
  const [before, after] = WORKSHOP_HEADLINE.split("trust");
  return (
    <div className="min-h-screen bg-[#faf8f4]">
        <MetaPixel pixelId={META_PIXEL_ID} />
        <WorkshopHeader />
        <main className="mx-auto grid max-w-5xl gap-10 px-5 py-6 sm:px-6 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2 lg:content-center lg:items-center lg:py-12">
          <div className="text-center lg:text-left">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4F46E5]">Free on-demand workshop</p>
            <h1 className="mb-5 text-4xl font-extrabold leading-[1.08] text-balance text-[#0f1530] sm:text-5xl">
              {before}
              <span className={`${accent} text-[#4F46E5]`}>trust</span>
              {after}
            </h1>
            <p className="mb-4 text-lg leading-relaxed text-slate-700 sm:text-xl">
              Walk away with a practical, five-step blueprint to create a preaching growth engine in your church—even if you&apos;re starting from scratch.
            </p>
            <p className="font-semibold text-slate-900">Your preaching team is one step away.</p>
          </div>
          <div id="signup" className="scroll-mt-6">
            <OptInForm />
          </div>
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
            <a href="#signup" className="cta-btn inline-flex w-full items-center justify-center rounded-full bg-[#4F46E5] px-7 py-4 font-bold text-white hover:bg-[#4338CA] sm:w-auto">
              Watch the Free Workshop
            </a>
          </div>
        </section>
        <WorkshopFooter />
    </div>
  );
}
