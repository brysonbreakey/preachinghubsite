import type { Metadata } from "next";
import { MetaPixel } from "@/components/MetaPixel";
import { OptInForm } from "@/components/workshop/OptInForm";
import { WorkshopFooter, WorkshopHeader } from "@/components/workshop/Chrome";
import { META_PIXEL_ID } from "@/lib/workshop";

// Where the church ads land. Not for search: /churches is the page to find.
export const metadata: Metadata = {
  title: { absolute: "Free Workshop for Lead Pastors | PreachingHub" },
  description: "A free 15–20 minute workshop on building a preaching team you can trust.",
  robots: { index: false, follow: false },
};

const accent = "font-[family-name:var(--font-lora)] italic font-normal";

const LEARN = [
  "Why developing preachers stalls, even with talented people",
  "What a 90-day development plan looks like for your team",
  "How your preachers get real feedback without it all landing on you",
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <MetaPixel pixelId={META_PIXEL_ID} />
      <WorkshopHeader />
      <main className="mx-auto grid max-w-5xl gap-10 px-5 py-6 sm:px-6 lg:grid-cols-2 lg:items-start lg:py-12">
        <div className="text-center lg:pt-8 lg:text-left">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4F46E5]">Free workshop for lead pastors</p>
          <h1 className="mb-5 text-4xl font-extrabold leading-[1.08] text-balance text-[#0f1530] sm:text-5xl">
            How to build a preaching team you can <span className={`${accent} text-[#4F46E5]`}>trust.</span>
          </h1>
          <p className="mb-6 text-lg leading-relaxed text-slate-700">15–20 minutes. Watch it as soon as you sign up.</p>
          <ul className="mx-auto max-w-md space-y-3 text-left text-slate-700 lg:mx-0">
            {LEARN.map((line) => (
              <li key={line} className="flex gap-2.5">
                <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <OptInForm />
        </div>
      </main>
      <WorkshopFooter />
    </div>
  );
}
