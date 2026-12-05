import type { Metadata } from "next";
import { MetaPixel } from "@/components/MetaPixel";
import { MetaLeadEvent } from "@/components/MetaLeadEvent";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import { TrialPitchPage } from "@/components/checklist/TrialPitchPage";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-jakarta" });
const lora = Lora({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-lora" });

// Same pixel ID as every earlier version of this page: the ID and the URL (/checklist/thank-you)
// are what Meta ties ad tracking and attribution to, not the page's content. This still fires the
// base PageView on load and nothing else, exactly as before.
const FB_PIXEL_ID = "1749227409631509";

// A thank-you page shouldn't be searchable.
export const metadata: Metadata = {
  title: "Your checklist is on its way — PreachingHub",
  robots: { index: false, follow: false },
};

// The checklist is on its way; the next step offered is the 14-day trial. People who don't preach
// most weeks arrive with ?preaches=less_often and don't load the Pixel (see lib/preachFrequency.ts).
export default async function Page({ searchParams }: { searchParams: Promise<{ preaches?: string }> }) {
  const { preaches } = await searchParams;
  return (
    <>
      {preaches !== "less_often" && <MetaPixel pixelId={FB_PIXEL_ID} />}
      <MetaLeadEvent />
      <div className={`${jakarta.variable} ${lora.variable}`}>
        <TrialPitchPage />
      </div>
    </>
  );
}
