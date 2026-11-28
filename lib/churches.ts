// Content for /churches (Church Partnerships). Prices, coaching minutes and license counts live
// here only, so the cards and FAQ can't drift apart. Keep this page short: one offer, said plainly.

export const STARTING_PRICE = 149;
export const EXTRA_LICENSE_PRICE = 39;

export type PartnershipId = "develop" | "equip" | "partner";

/** The whole offer: what every church gets, each tied to the problem it removes. */
export const WHAT_YOU_GET = [
  { title: "A 90-day development plan", body: "Who you're developing, what each one works on, and when they preach. Your youth pastor and your first-time preacher don't need the same next step.", solves: "No more guessing where to start." },
  { title: "A group coaching call every month", body: "Training, sermon workshopping and Q&A. Your young adult pastor, associate pastor and future preachers learn side by side.", solves: "They grow without you teaching it." },
  { title: "An AI preaching coach for every preacher", body: "A coaching report on every sermon and a voice memo with the top takeaway, plus feedback on delivery and body language. Practice run on Tuesday or youth night message on Wednesday, they get coached.", solves: "You don't have to review every sermon." },
  { title: "PreachingHub for every preacher", body: "Sermon Builder, rehearsal, Pulpit Mode and Preaching DNA, which shows each person's patterns over time.", solves: "Everyone prepares the same proven way." },
  { title: "A resource library for the weeks in between", body: "Training videos, downloadable guides and research tools. Your future preacher can work on their opening tonight instead of waiting for the next call.", solves: "Growth doesn't wait for the next call." },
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
  recommended?: boolean;
}[] = [
  { id: "develop", name: "Develop", tagline: "Give your team a system.", price: 149, preachers: 2, pastorAccount: false, founding: { price: 129, churches: "five" }, includes: ["Complete Preaching Team Blueprint", "Preaching assessments and development plans", "Full training and resource library", "Monthly live group coaching"] },
  { id: "equip", name: "Equip", tagline: "Give your team a coach.", price: 299, preachers: 3, pastorAccount: true, includes: ["Everything in Develop", "30 minutes of private coaching every month"], recommended: true },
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

export const GUARANTEE =
  "Have your preachers attend the monthly group coaching calls and each submit two sermons or practice runs a month for 90 days. If you don't see growth, your next month is free.";

export const FAQS: { q: string; a: string }[] = [
  { q: "Do preachers need to be preaching on Sundays?", a: "No. Youth, young adults, small groups and other ministry settings all count. You can start with just one person." },
  { q: "Will they all end up sounding the same?", a: "No. Shared standards, not identical personalities. Your church keeps theological oversight and decides who is ready to preach." },
  { q: "How does private coaching work?", a: "Use it on an upcoming sermon, one preacher's growth area or the whole team. Equip includes 30 minutes a month. Partner includes 60, as one session or two. Unused time doesn't roll over." },
  { q: "Will you review every sermon we preach?", a: "Every sermon can get an automated coaching report. Personal review happens during scheduled coaching time, so it isn't unlimited." },
  { q: "Is there a long-term contract?", a: "No, it's billed monthly. We recommend giving it one 90-day cycle so your preachers have time to put it into practice." },
];
