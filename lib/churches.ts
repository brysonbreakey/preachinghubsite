// Content for /churches (Church Partnerships). Prices, coaching minutes and license counts live
// here only, so the cards and FAQ can't drift apart. Keep this page short: one offer, said plainly.

export const STARTING_PRICE = 199;
export const EXTRA_LICENSE_PRICE = 39;

export type PartnershipId = "develop" | "equip" | "partner";

/** The whole offer: what every church gets, each tied to the problem it removes. */
export const WHAT_YOU_GET = [
  { title: "A 90-day development plan", body: "Who you're developing, what each one works on, and when they preach. Your youth pastor and your first-time preacher don't need the same next step.", solves: "No more guessing where to start." },
  { title: "A live Preaching Lab every month", body: "Training, sermon workshopping and Q&A. Your young adult pastor, associate pastor and future preachers learn side by side.", solves: "They grow without you teaching it." },
  { title: "An AI preaching coach for every preacher", body: "A coaching report on every sermon and a voice memo with the top takeaway, plus feedback on delivery and body language. Practice run on Tuesday or youth night message on Wednesday, they get coached.", solves: "You don't have to review every sermon." },
  { title: "PreachingHub for every preacher", body: "Sermon Builder, rehearsal, Pulpit Mode and Preaching DNA, which shows each person's patterns over time.", solves: "Everyone prepares the same proven way." },
];

type CardItem = { title: string; detail: string };

/** Spelled out on every pricing card, so nobody has to scroll up to learn what they're buying. */
export const EVERY_PARTNERSHIP: CardItem[] = [
  { title: "90-day development plan", detail: "A clear next step for each preacher" },
  { title: "Monthly live Preaching Lab", detail: "Training, sermon workshopping and Q&A" },
  { title: "Unlimited AI coaching reports", detail: "What's working, how to grow and the top priority" },
  { title: "Voice memo from their AI coach", detail: "The main takeaway, said out loud" },
  { title: "AI delivery analysis", detail: "Tone, volume, pace, filler words and body language" },
  { title: "Preaching DNA", detail: "Strengths and habits across all their sermons" },
  { title: "Sermon Builder and Pulpit Mode", detail: "Prepare, rehearse and preach in one place" },
  { title: "Shared preaching calendar", detail: "Assign sermons, see who's up next and share notes for feedback before Sunday" },
  { title: "Bonus: your own account, free", detail: "Full access for the lead pastor, on top of your preacher accounts" },
];

export const PARTNERSHIPS: {
  id: PartnershipId;
  name: string;
  tagline: string;
  price: number;
  preachers: number;
  example: string;
  /** Human coaching and leader support on top of EVERY_PARTNERSHIP. */
  coaching: CardItem[];
  recommended?: boolean;
}[] = [
  {
    id: "develop",
    name: "Develop",
    tagline: "Give your team a system.",
    price: 199,
    preachers: 3,
    example: "Say, your youth pastor, young adult pastor and one future preacher.",
    coaching: [],
  },
  {
    id: "equip",
    name: "Equip",
    tagline: "Give your team a coach.",
    price: 399,
    preachers: 3,
    example: "Say, an associate pastor, youth pastor and emerging preacher who are getting more Sundays.",
    coaching: [{ title: "30 minutes of private coaching monthly", detail: "On a real upcoming sermon, one preacher's growth area or the whole team" }],
    recommended: true,
  },
  {
    id: "partner",
    name: "Partner",
    tagline: "Get a partner who helps you lead it.",
    price: 699,
    preachers: 5,
    example: "Say, campus, youth and young adult pastors plus two future preachers.",
    coaching: [
      { title: "60 minutes of private coaching monthly", detail: "One session or two, on real sermons and real people" },
      { title: "Quarterly strategy session with you", detail: "Decide who's ready for what next" },
      { title: "A fresh 90-day plan each quarter", detail: "So development doesn't stall after the first one" },
    ],
  },
];

export const GUARANTEE =
  "Have your preachers attend the monthly Labs and each submit two sermons or practice runs a month for 90 days. If you don't see growth, your next month is free.";

export const FOUNDING =
  "We're looking for our first partner churches. Your monthly price stays locked for as long as you stay, and you let us share your story of developing your team.";

export const FAQS: { q: string; a: string }[] = [
  { q: "Do preachers need to be preaching on Sundays?", a: "No. Youth, young adults, small groups and other ministry settings all count. You can start with just one person." },
  { q: "Will they all end up sounding the same?", a: "No. Shared standards, not identical personalities. Your church keeps theological oversight and decides who is ready to preach." },
  { q: "How does private coaching work?", a: "Use it on an upcoming sermon, one preacher's growth area or the whole team. Equip includes 30 minutes a month. Partner includes 60, as one session or two. Unused time doesn't roll over." },
  { q: "Will you review every sermon we preach?", a: "Every sermon can get an automated coaching report. Personal review happens during scheduled coaching time, so it isn't unlimited." },
  { q: "Is there a long-term contract?", a: "No, it's billed monthly. We recommend giving it one 90-day cycle so your preachers have time to put it into practice." },
];
