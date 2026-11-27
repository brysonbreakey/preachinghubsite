import type { Metadata } from "next";
import { ChurchActionsProvider, StrategyButton } from "@/components/churches/ChurchActions";
import { MetaPixel } from "@/components/MetaPixel";
import { MetaWorkshopLead } from "@/components/workshop/MetaWorkshopLead";
import { WorkshopFooter, WorkshopHeader } from "@/components/workshop/Chrome";
import { META_PIXEL_ID, WORKSHOP_DISCOVER, WORKSHOP_HEADLINE, WORKSHOP_YOUTUBE_ID } from "@/lib/workshop";

export const metadata: Metadata = {
  title: { absolute: "Watch the Workshop | PreachingHub" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <ChurchActionsProvider useRemembered>
      <div className="min-h-screen bg-[#faf8f4]">
        <MetaPixel pixelId={META_PIXEL_ID} />
        <MetaWorkshopLead />
        <WorkshopHeader />
        <main className="mx-auto max-w-3xl px-5 pt-2 pb-10 text-center sm:px-6">
          <h1 className="mb-4 text-3xl font-extrabold leading-[1.1] text-balance text-[#0f1530] sm:text-4xl">
            {WORKSHOP_HEADLINE}
          </h1>
          <div className="mx-auto mb-6 max-w-2xl text-left">
            <p className="mb-2 font-bold text-[#0f1530]">In this video, you&apos;ll discover how to…</p>
            <ul className="space-y-1.5 leading-snug text-slate-700">
              {WORKSHOP_DISCOVER.map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#0f1530] shadow-2xl shadow-slate-900/20">
            {WORKSHOP_YOUTUBE_ID ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${WORKSHOP_YOUTUBE_ID}?rel=0&modestbranding=1&playsinline=1`}
                title="Workshop video"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <p className="absolute inset-0 flex items-center justify-center font-semibold text-white/80">Workshop video coming soon</p>
            )}
          </div>
          <div className="mt-10">
            <h2 className="text-2xl font-extrabold text-balance text-[#0f1530]">Want these five steps mapped to your team?</h2>
            <p className="mx-auto mt-2 mb-6 max-w-xl text-lg leading-relaxed text-slate-700">
              In 20 minutes, we&apos;ll build your 90-day plan. It&apos;s yours to keep, even if you never partner with us.
            </p>
            <StrategyButton location="workshop_watch" className="w-full sm:w-auto">
              Book a Free Strategy Session
            </StrategyButton>
          </div>
        </main>
        <WorkshopFooter />
      </div>
    </ChurchActionsProvider>
  );
}
