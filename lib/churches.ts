// Content for /churches (Church Partnerships). Prices, coaching minutes and license counts live
// here only, so the cards, comparison and FAQ can't drift apart.

export const STARTING_PRICE = 199;
export const EXTRA_LICENSE_PRICE = 39;

export type PartnershipId = "develop" | "equip" | "partner";

export const PARTNERSHIPS: {
  id: PartnershipId;
  name: string;
  tagline: string;
  price: number;
  forWho: string;
  intro: string;
  includes: string[];
  bestFor: string;
  recommended?: boolean;
}[] = [
  {
    id: "develop",
    name: "Develop",
    tagline: "Give your team a system for growth.",
    price: 199,
    forWho: "For churches ready to establish an intentional preaching development process.",
    intro: "Includes:",
    includes: [
      "Everything listed above",
      "3 full PreachingHub licenses",
      "Monthly shared live coaching and training",
      "Complete development framework and resource library",
      "Initial personalized 90-day development plan",
    ],
    bestFor: "Best for churches that want to facilitate development internally with proven tools, training and systems.",
  },
  {
    id: "equip",
    name: "Equip",
    tagline: "Give your team a preaching coach.",
    price: 399,
    forWho: "For churches that want personalized coaching alongside a complete development system.",
    intro: "Includes everything in Develop, plus:",
    includes: [
      "30 minutes of private coaching every month",
      "Individual or team coaching",
      "Hands-on help with upcoming sermons",
      "Personalized guidance on development priorities",
    ],
    bestFor: "Best for churches that want an experienced coach helping their preachers put what they're learning into practice.",
    recommended: true,
  },
  {
    id: "partner",
    name: "Partner",
    tagline: "Give your church a preaching development partner.",
    price: 699,
    forWho: "For churches that want a deeper level of coaching and strategic support.",
    intro: "Includes everything in Equip, with:",
    includes: [
      "5 total PreachingHub licenses",
      "60 total minutes of private coaching every month",
      "Flexible 30- or 60-minute coaching sessions",
      "Quarterly lead pastor strategy consultation",
      "Ongoing 90-day development planning",
      "Strategic guidance for your preaching team",
    ],
    bestFor: "Best for churches that want ongoing support in developing a healthy, dependable preaching team.",
  },
];

// `ready: false` shows an "In development" label wherever the item appears. These are written
// resources with nothing to point to in the app or on disk yet; set to true once each one exists.
export type Resource = { name: string; body: string; ready?: boolean };

export const FRAMEWORK = [
  { n: "01", key: "People", title: "Identify the right people.", body: "Recognize potential preachers, assess their current abilities and establish individual development priorities." },
  { n: "02", key: "Process", title: "Establish a shared preparation process.", body: "Give every preacher a reliable system for developing biblically faithful, clear and compelling sermons without sacrificing their unique voice." },
  { n: "03", key: "Practice", title: "Create intentional preaching opportunities.", body: "Build a development pathway that gives emerging preachers meaningful opportunities to practice and progressively grow in responsibility." },
  { n: "04", key: "Progress", title: "Make improvement intentional.", body: "Establish consistent feedback standards, identify growth opportunities and track development over time." },
  { n: "05", key: "Partnership", title: "Establish a sustainable coaching rhythm.", body: "Create an ongoing development system that doesn't depend entirely on the lead pastor's availability." },
];

export const VALUE_STACK: { key: string; heading: string; items: Resource[] }[] = [
  {
    key: "People",
    heading: "Know who you're developing and what they need.",
    items: [
      { name: "The Preacher Assessment Framework", body: "Identify the strengths, weaknesses and development opportunities of emerging preachers.", ready: false },
      { name: "Individual Development Roadmaps", body: "Help each preacher focus on the specific skills that will make the greatest difference in their communication.", ready: false },
      { name: "90-Day Preaching Team Development Plan", body: "Establish clear priorities, milestones and next steps for developing your team over the next three months." },
    ],
  },
  {
    key: "Process",
    heading: "Give everyone a reliable way to prepare.",
    items: [
      { name: "The Sermon Preparation Framework", body: "Give your preachers a repeatable process for moving from biblical study to a finished sermon." },
      { name: "Sermon Preparation Standards", body: "Establish shared expectations for biblical faithfulness, clarity, structure, relevance and application.", ready: false },
      { name: "Sermon Workspace", body: "A dedicated digital environment for researching, organizing, writing and refining sermons." },
      { name: "Sermon Template Library", body: "Give your team access to proven sermon structures and communication frameworks so they never have to start from a blank page." },
      { name: "Research and Preparation Tools", body: "Help preachers move through the preparation process with greater focus and efficiency." },
    ],
  },
  {
    key: "Practice",
    heading: "Develop confidence through intentional experience.",
    items: [
      { name: "The Preaching Development Ladder", body: "Create progressively challenging preaching opportunities based on each communicator's readiness and development needs.", ready: false },
      { name: "Guided Rehearsal Tools", body: "Help preachers practice their messages before stepping onto the platform." },
      { name: "Pulpit Mode", body: "Give preachers a dedicated preaching interface designed to help them communicate their messages with confidence." },
      { name: "Practical Development Exercises", body: "Give emerging communicators targeted exercises to strengthen their preaching skills between speaking opportunities.", ready: false },
    ],
  },
  {
    key: "Progress",
    heading: "Turn every sermon into a growth opportunity.",
    items: [
      { name: "SermonCheck", body: "Give preachers access to automated, actionable sermon feedback so they can identify opportunities for improvement without waiting for the lead pastor to review every message." },
      { name: "The Sermon Feedback Framework", body: "Establish a consistent language for evaluating sermons and providing constructive feedback across your team.", ready: false },
      { name: "Preaching Development Tracking", body: "Help preachers recognize recurring strengths and weaknesses and make their growth more intentional." },
      { name: "Team Dashboard", body: "Give your church a centralized environment for managing its preaching team and supporting collaboration." },
    ],
  },
  {
    key: "Partnership",
    heading: "Keep development moving forward.",
    items: [
      { name: "The Monthly Preaching Lab", body: "A live, shared coaching experience where preachers receive practical training, participate in sermon workshops and ask real preaching questions." },
      { name: "On-Demand Preaching Training Library", body: "Access practical training on sermon preparation, biblical communication, storytelling, structure, delivery, creativity and more." },
      { name: "Private Preaching Coaching", body: "Work directly with a PreachingHub coach on upcoming sermons, specific communication challenges or team development priorities. Included in Equip and Partner memberships." },
      { name: "Lead Pastor Strategy Consultations", body: "Receive dedicated guidance on developing your preaching team, creating sustainable rhythms and establishing long-term development priorities. Included in Partner memberships." },
    ],
  },
];

export const COMMON_INCLUSIONS: { name: string; ready?: boolean }[] = [
  { name: "The complete Preaching Team Blueprint" },
  { name: "A personalized initial 90-day development plan" },
  { name: "Preacher assessment frameworks", ready: false },
  { name: "Sermon preparation systems and standards", ready: false },
  { name: "The Preaching Development Ladder", ready: false },
  { name: "Sermon feedback frameworks", ready: false },
  { name: "Practical preaching development exercises", ready: false },
  { name: "Full PreachingHub software access for licensed preachers" },
  { name: "Automated SermonCheck feedback" },
  { name: "Sermon preparation and template libraries" },
  { name: "Rehearsal and preaching tools" },
  { name: "Team dashboard" },
  { name: "Full on-demand preaching training library" },
  { name: "One live monthly Preaching Lab" },
];

export const FAQS: { q: string; a: string }[] = [
  { q: "How many preachers do we need to get started?", a: "You can begin with just one person you want to develop alongside your existing preaching responsibilities. Develop and Equip include three full software licenses, while Partner includes five." },
  { q: "Does everyone need to preach on Sunday mornings?", a: "No. Our framework is designed to develop communicators across different ministry environments, including youth ministry, young adults, small groups, ministry gatherings and Sunday services." },
  { q: "Will our preachers be expected to preach in a particular style?", a: "No. We believe in shared standards, not identical personalities. Our goal is to help each preacher communicate God's Word effectively while developing their own authentic voice." },
  { q: "Who provides the coaching?", a: "Coaching is delivered by PreachingHub coaches using our established preaching development methodology." },
  { q: "What happens during the monthly Preaching Lab?", a: "The Preaching Lab is a shared live coaching experience combining practical training, sermon workshops and opportunities to ask questions. Licensed preachers from participating churches are invited to attend." },
  { q: "How does private coaching work?", a: "Equip churches receive 30 minutes of private coaching each month. Partner churches receive 60 minutes, which can be used as one 60-minute session or two 30-minute sessions. Coaching can focus on an upcoming sermon, an individual development priority or a team development need. Unused coaching time does not roll over." },
  { q: "Will you review every sermon our team preaches?", a: "Your preachers have access to automated SermonCheck feedback through PreachingHub. Personalized coaching and sermon development take place during scheduled coaching sessions. Unlimited manual sermon reviews are not included." },
  { q: "Can we add more preachers?", a: "Yes. Additional full PreachingHub licenses are available for $39 per preacher per month." },
  { q: "Can our church use its own theological and preaching standards?", a: "Absolutely. Your church retains responsibility for theological oversight, pastoral leadership and determining who is ready to preach. We help your team grow within that context." },
  { q: "Is this just preaching software?", a: "No. While full PreachingHub software access is included, church partnerships combine technology, training, development frameworks, feedback systems and ongoing coaching." },
  { q: "Is there a long-term contract?", a: "Church partnerships are billed monthly. We recommend committing to at least one 90-day development cycle to establish a healthy rhythm and give your preachers time to implement what they're learning." },
  { q: "What if we're not sure which partnership is right for us?", a: "That's exactly what the free strategy session is designed to help you determine. We'll recommend the level of support that makes sense for your church." },
];
