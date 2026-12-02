// Content for /churches (Church Partnerships). Prices, coaching minutes and license counts live
// here only, so the cards and FAQ can't drift apart. Keep this page short: one offer, said plainly.

import type { TileIconName } from "@/components/churches/TileIcon";

export const EXTRA_LICENSE_PRICE = 39;
/** Listed on every partnership, right under the platform access line. */
export const ONBOARDING_CALL = "Team onboarding call";

export type PartnershipId = "develop" | "equip" | "partner";

/** The whole offer: what every church gets, each tied to the problem it removes. */
export const WHAT_YOU_GET: { icon: TileIconName; title: string; body: string; solves: string }[] = [
  { icon: "plan", title: "A 90-day development plan", body: "Who you're developing, what each one works on, and when they preach. Your youth pastor and your first-time preacher don't need the same next step.", solves: "No more guessing where to start." },
  { icon: "preachinghub", title: "PreachingHub for every preacher", body: "Sermon Builder, rehearsal, Pulpit Mode and Preaching DNA, which shows each person's patterns over time.", solves: "Everyone prepares the same proven way." },
  { icon: "group", title: "A group coaching call every month", body: "Training, sermon workshopping and Q&A. Your young adult pastor, associate pastor and future preachers learn side by side.", solves: "They grow without you teaching it." },
  { icon: "feedback", title: "Feedback on every sermon, before and after", body: "Our expert-trained AI coach reviews the preacher's notes before they preach and watches the message after. They get a written coaching report, a voice memo with the top takeaway, and actionable feedback on everything from content, pace, volume, and more.", solves: "You don't have to review every sermon." },
  { icon: "calendar", title: "A shared preaching calendar", body: "See who's preaching, when, and how far along their prep is. Assign a message, and they can share their notes with you for feedback before Sunday.", solves: "No more Saturday surprises." },
  { icon: "library", title: "A resource library for the weeks in between", body: "Training videos, downloadable guides and research tools. Your future preacher can work on their opening tonight instead of waiting for the next call.", solves: "Growth doesn't wait for the next call." },
];

export const PARTNERSHIPS: {
  id: PartnershipId;
  name: string;
  tagline: string;
  price: number;
  preachers: number;
  /** The lead pastor's own account, free. Equip and Partner only. */
  pastorAccount: boolean;
  /** Listed under the platform access line. */
  includes: string[];
  /** A limited launch rate. Delete it once the spots are filled. */
  founding?: { price: number; churches: string };
}[] = [
  { id: "develop", name: "Develop", tagline: "Give your team a system.", price: 149, preachers: 2, pastorAccount: false, founding: { price: 129, churches: "ten" }, includes: ["Complete Preaching Team Blueprint", "Preaching assessments and development plans", "Full training and resource library", "Monthly live group coaching"] },
  { id: "equip", name: "Equip", tagline: "Give your team a coach.", price: 299, preachers: 3, pastorAccount: true, includes: ["Everything in Develop", "30 minutes of private coaching every month"] },
  {
    id: "partner",
    name: "Partner",
    tagline: "Get a partner who helps you lead it.",
    price: 599,
    preachers: 5,
    pastorAccount: true,
    includes: ["Everything in Develop and Equip", "60 minutes of private coaching every month", "A quarterly strategy session with you"],
  },
];

/** The lowest price on offer today. It returns to the regular price when the founding offer is deleted. */
export const STARTING_PRICE = PARTNERSHIPS[0].founding?.price ?? PARTNERSHIPS[0].price;

export const GUARANTEE =
  "Have your preachers attend the monthly group coaching calls and each submit two sermons or practice runs a month for 90 days. If you don't see growth, your next month is free.";

export const FAQS: { q: string; a: string }[] = [
  { q: "Do preachers need to be preaching on Sundays?", a: "No. Youth, young adults, small groups and other ministry settings all count. You can start with just one person." },
  { q: "Will they all end up sounding the same?", a: "No. Shared standards, not identical personalities. Your church keeps theological oversight and decides who is ready to preach." },
  { q: "How does private coaching work?", a: "Use it on an upcoming sermon, one preacher's growth area or the whole team. Equip includes 30 minutes a month. Partner includes 60, as one session or two. Unused time doesn't roll over." },
  { q: "Will you review every sermon we preach?", a: "Every sermon can get an automated coaching report. Personal review happens during scheduled coaching time, so it isn't unlimited." },
  { q: "Is there a long-term contract?", a: "No, it's billed monthly. We recommend giving it one 90-day cycle so your preachers have time to put it into practice." },
];
