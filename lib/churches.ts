// Content for /churches (Church Partnerships). Prices, coaching minutes and license counts live
// here only, so the cards and FAQ can't drift apart. Keep this page short: one offer, said plainly.

export const STARTING_PRICE = 199;
export const EXTRA_LICENSE_PRICE = 39;

export type PartnershipId = "develop" | "equip" | "partner";

/** The whole offer: what every church gets, each tied to the problem it removes. */
export const WHAT_YOU_GET = [
  { title: "A 90-day development plan", body: "Who you're developing, what each one works on, and when they preach.", solves: "No more guessing where to start." },
  { title: "A live Preaching Lab every month", body: "Training, sermon workshopping and Q&A for your preachers.", solves: "They grow without you teaching it." },
  { title: "PreachingHub for each preacher", body: "Sermon builder, rehearsal, Pulpit Mode and the training library.", solves: "Everyone prepares the same proven way." },
  { title: "Feedback on every sermon", body: "An automated coaching report after they preach or rehearse.", solves: "You don't have to review it all." },
];

export const PARTNERSHIPS: {
  id: PartnershipId;
  name: string;
  tagline: string;
  price: number;
  includes: string[];
  recommended?: boolean;
}[] = [
  { id: "develop", name: "Develop", tagline: "Give your team a system.", price: 199, includes: ["All 4 things above", "3 preachers"] },
  {
    id: "equip",
    name: "Equip",
    tagline: "Give your team a coach.",
    price: 399,
    includes: ["All 4 things above", "3 preachers", "30 minutes of private coaching every month"],
    recommended: true,
  },
  {
    id: "partner",
    name: "Partner",
    tagline: "Get a partner who helps you lead it.",
    price: 699,
    includes: ["All 4 things above", "5 preachers", "60 minutes of private coaching every month", "Quarterly strategy session with you", "Your 90-day plan, renewed each quarter"],
  },
];

export const FAQS: { q: string; a: string }[] = [
  { q: "Do preachers need to be preaching on Sundays?", a: "No. Youth, young adults, small groups and other ministry settings all count. You can start with just one person." },
  { q: "Will they all end up sounding the same?", a: "No. Shared standards, not identical personalities. Your church keeps theological oversight and decides who is ready to preach." },
  { q: "How does private coaching work?", a: "Use it on an upcoming sermon, one preacher's growth area or the whole team. Equip includes 30 minutes a month. Partner includes 60, as one session or two. Unused time doesn't roll over." },
  { q: "Will you review every sermon we preach?", a: "Every sermon can get an automated coaching report. Personal review happens during scheduled coaching time, so it isn't unlimited." },
  { q: "Is there a long-term contract?", a: "No, it's billed monthly. We recommend giving it one 90-day cycle so your preachers have time to put it into practice." },
];
