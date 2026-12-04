import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import { ChallengeEnded } from "@/components/challenge/ChallengeEnded";
import { getKickoffCalendar } from "@/lib/challengeRun";
import { getCohort } from "@/lib/challengeCohort";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-jakarta" });
const lora = Lora({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-lora" });

const title = "7-Day Preaching Growth Challenge | PreachingHub";
const description = "The 7-Day Preaching Growth Challenge has ended. Join the waitlist to hear when it runs again.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/challenge" },
  openGraph: { title, description, url: "/challenge", images: [{ url: "/challenge-og-free.png", width: 1200, height: 630, alt: "7-Day Preaching Growth Challenge" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/challenge-og-free.png"] },
};

// The challenge is between runs, so /challenge says it has ended and offers the waitlist. For the
// next run, render <ChallengeRoute variant="landing" searchParams={searchParams} /> here again
// (see git history for the full page's metadata).
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams;
  const [cohort, calendar] = await Promise.all([getCohort(), getKickoffCalendar()]);
  return (
    <div className={`${jakarta.variable} ${lora.variable}`}>
      <ChallengeEnded cohort={cohort} calendar={calendar} fromChecklist={from === "checklist"} />
    </div>
  );
}
