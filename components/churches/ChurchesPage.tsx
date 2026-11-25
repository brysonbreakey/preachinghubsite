import Image from "next/image";
import { ChurchActionsProvider, ExploreLink, StrategyButton, TrainingButton } from "@/components/churches/ChurchActions";
import { COMMON_INCLUSIONS, EXTRA_LICENSE_PRICE, FAQS, FRAMEWORK, PARTNERSHIPS, STARTING_PRICE, VALUE_STACK } from "@/lib/churches";
import { CHURCHES_TESTIMONIALS } from "@/lib/testimonials";

// ─── Shared bits ─────────────────────────────────────────────────────────────

const H2 = "text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] text-balance";
const accent = "font-[family-name:var(--font-lora)] italic font-normal";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`mb-4 text-xs font-bold uppercase tracking-[0.18em] ${light ? "text-indigo-300" : "text-[#4F46E5]"}`}>{children}</p>;
}

function Section({ id, className = "", children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`px-5 sm:px-6 py-20 sm:py-28 scroll-mt-24 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

function InDevelopment({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`ml-2 inline-block whitespace-nowrap rounded-full border px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide ${dark ? "border-amber-300/50 text-amber-200" : "border-amber-300 bg-amber-50 text-amber-800"}`}>
      In development
    </span>
  );
}

function Shot({ src, alt, width, height, sizes, eager = false }: { src: string; alt: string; width: number; height: number; sizes: string; eager?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} loading={eager ? "eager" : "lazy"} className="h-auto w-full" />
    </div>
  );
}

const WORKSPACE = { src: "/images/churches/sermon-workspace.jpg", width: 1800, height: 989, alt: "PreachingHub sermon workspace: the prep steps beside a sermon manuscript" };
const SERMON_LIST = { src: "/images/churches/sermon-list.jpg", width: 1600, height: 852, alt: "PreachingHub sermon list showing each sermon's date and preparation progress" };

/** The top of the real sample coaching report. */
function ReportCrop({ className = "", sizes, eager = false }: { className?: string; sizes: string; eager?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 ${className}`}>
      <Image src="/images/sample-coaching-report-v5.jpg" alt="Sample PreachingHub coaching report with an overall summary and analysis breakdown" fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover object-top" />
    </div>
  );
}

// ─── 1. Hero ─────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="overflow-hidden bg-[#faf8f4] px-5 pt-32 pb-20 sm:px-6 sm:pt-40 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Eyebrow>Preaching development for churches</Eyebrow>
          <h1 className="mb-6 text-[2.6rem] font-extrabold leading-[1.04] text-[#0f1530] text-balance sm:text-6xl">
            Build a preaching team you can <span className={`${accent} text-[#4F46E5]`}>trust.</span>
          </h1>
          <p className="mb-4 max-w-xl text-lg leading-relaxed text-slate-700 sm:text-xl">
            Develop confident, capable preachers who communicate God&apos;s Word with clarity and excellence—without becoming a full-time preaching coach yourself.
          </p>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-500">
            PreachingHub gives your church the systems, training, tools and expert coaching to intentionally develop your preaching team.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <StrategyButton location="hero">Book a Free Strategy Session</StrategyButton>
            <ExploreLink />
          </div>
          <p className="mt-4 text-sm text-slate-500">Church partnerships starting at ${STARTING_PRICE}/month.</p>
        </div>

        {/* The whole system at once: workspace, feedback report, plan, and the five parts. */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <Shot {...WORKSPACE} sizes="(min-width: 1024px) 560px, 100vw" eager />
          <div className="relative -mt-6 grid grid-cols-2 gap-3 px-3 sm:-mt-12 sm:gap-4 sm:px-6">
            <ReportCrop className="aspect-[4/5]" sizes="(min-width: 1024px) 260px, 45vw" eager />
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-900/10 sm:p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#4F46E5]">90-day development plan</p>
              <p className="mt-0.5 text-[10px] text-slate-400">Illustrative sample</p>
              <ol className="mt-3 space-y-2.5 text-xs text-slate-700 sm:text-sm">
                {["Month 1: One clear main idea", "Month 2: Application that lands", "Month 3: A stronger conclusion"].map((t) => (
                  <li key={t} className="border-l-2 border-[#4F46E5] pl-2.5 leading-snug">
                    {t}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <ul aria-label="The five parts of the Preaching Team Blueprint" className="mt-4 flex flex-wrap justify-center gap-2">
            {FRAMEWORK.map((f) => (
              <li key={f.key} className="rounded-full bg-[#0f1530] px-3 py-1.5 text-xs font-semibold text-white">
                {f.n} {f.key}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── 2. Problem ──────────────────────────────────────────────────────────────

const PAINS = [
  "You have gifted people who need help becoming effective preachers.",
  "Giving feedback takes time, and you're not always sure where to start.",
  "Every preacher has a different sermon preparation process.",
  "Preaching opportunities happen out of necessity rather than intentional development.",
  "You're carrying most of the preaching responsibility yourself.",
  "You want to develop your team, but you don't have another five hours a week.",
];

function Problem() {
  return (
    <Section className="bg-white">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className={`${H2} mb-8 text-[#0f1530]`}>You shouldn&apos;t have to choose between taking a Sunday off and maintaining the quality of your pulpit.</h2>
          <div className="space-y-4 text-lg leading-relaxed text-slate-600">
            <p>You want to develop other preachers. You want your staff to grow in their ability to communicate God&apos;s Word. You want to create opportunities for emerging leaders.</p>
            <p>But developing great preachers takes time.</p>
            <p>And between leading your staff, caring for your congregation, preparing your own sermons and everything else that comes with pastoring a church, intentional preaching development often gets pushed to the bottom of the list.</p>
            <p className="font-semibold text-slate-900">So you keep preaching.</p>
            <p>Not because you don&apos;t believe in your team, but because you haven&apos;t had the time to develop a team you can confidently hand the microphone to.</p>
          </div>
        </div>
        <ul className="divide-y divide-slate-200 self-center border-y border-slate-200">
          {PAINS.map((p) => (
            <li key={p} className="flex gap-4 py-5 text-lg leading-snug text-slate-800">
              <span aria-hidden="true" className="mt-2.5 h-px w-5 shrink-0 bg-[#4F46E5]" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-20 max-w-3xl text-center text-2xl leading-snug text-slate-500 sm:text-3xl">
        The problem isn&apos;t necessarily a lack of potential.
        <br />
        <span className={`${accent} text-[#0f1530]`}>It&apos;s a lack of a system for developing that potential.</span>
      </p>
    </Section>
  );
}

// ─── 3. Reframe ──────────────────────────────────────────────────────────────

const OUTCOMES = [
  { title: "Develop better preachers.", body: "Give emerging communicators the tools, training and feedback they need to grow in biblical faithfulness, clarity, creativity and confidence." },
  { title: "Build a healthier preaching rhythm.", body: "Create a deeper bench of dependable preachers so you can share responsibility, develop leaders and lead from a healthier place." },
  { title: "Reclaim your time.", body: "Stop trying to build training resources, preparation systems and coaching processes from scratch. Give your team an established system for growth." },
];

function Reframe() {
  return (
    <Section className="bg-[#0f1530] text-white">
      <div className="max-w-3xl">
        <h2 className={`${H2} mb-8`}>What if developing your preaching team didn&apos;t depend entirely on you?</h2>
        <div className="space-y-4 text-lg leading-relaxed text-slate-300">
          <p>Imagine having a clear development pathway for every preacher on your team.</p>
          <p>Everyone understands your church&apos;s preaching standards. Everyone has a proven process for preparing sermons. Every preaching opportunity contributes to their growth. Feedback is consistent, actionable and measurable.</p>
          <p>And you have someone helping you facilitate that development.</p>
          <p className="text-white">That&apos;s what PreachingHub Church Partnerships are designed to provide.</p>
        </div>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {OUTCOMES.map((o) => (
          <div key={o.title} className="rounded-2xl border border-white/15 bg-white/5 p-7">
            <h3 className="mb-3 text-2xl font-bold">{o.title}</h3>
            <p className="leading-relaxed text-slate-300">{o.body}</p>
          </div>
        ))}
      </div>
      <p className={`${accent} mx-auto mt-16 max-w-3xl text-center text-2xl leading-snug text-indigo-200 sm:text-3xl`}>
        You can own the development of your preaching team without personally doing all the developing.
      </p>
    </Section>
  );
}

// ─── 4. Framework ────────────────────────────────────────────────────────────

function Framework() {
  return (
    <Section className="bg-[#faf8f4]">
      <div className="max-w-3xl">
        <Eyebrow>Our development methodology</Eyebrow>
        <h2 className={`${H2} mb-6 text-[#0f1530]`}>
          Great preaching teams aren&apos;t built by accident. <span className={`${accent} text-[#4F46E5]`}>They&apos;re built with a blueprint.</span>
        </h2>
        <p className="text-lg leading-relaxed text-slate-600">
          The Preaching Team Blueprint is our five-part framework for intentionally developing preachers within the local church. Rather than relying on occasional feedback or hoping that experience alone produces growth, we help churches establish five essential components of a healthy preaching development system.
        </p>
      </div>
      {/* Five connected parts: a spine down the side on phones, across the top on desktop. */}
      <ol className="mt-16 grid gap-0 lg:grid-cols-5">
        {FRAMEWORK.map((f, i) => (
          <li key={f.key} className="relative pb-10 pl-16 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-6">
            {i < FRAMEWORK.length - 1 && (
              <span aria-hidden="true" className="absolute left-[1.35rem] top-11 bottom-0 w-0.5 bg-indigo-200 lg:left-11 lg:right-0 lg:top-[1.35rem] lg:bottom-auto lg:h-0.5 lg:w-auto" />
            )}
            <span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-[#4F46E5] text-sm font-bold text-white lg:relative">{f.n}</span>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 lg:mt-5">{f.key}</p>
            <h3 className="mt-2 mb-2 text-lg font-bold leading-snug text-[#0f1530]">{f.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{f.body}</p>
          </li>
        ))}
      </ol>
      <div className="mx-auto mt-16 max-w-2xl text-center">
        <p className="text-lg text-slate-700">Every PreachingHub Church Partnership is built around these five components.</p>
        <p className="mt-2 mb-8 text-lg text-slate-500">We&apos;re not simply giving your team more information. We&apos;re helping you establish an environment where better preachers are continually developed.</p>
        <StrategyButton location="framework">Get a Development Plan for Your Church</StrategyButton>
      </div>
    </Section>
  );
}

// ─── 5. Value stack ──────────────────────────────────────────────────────────

function StackVisual({ part }: { part: string }) {
  if (part === "Process") return <Shot {...WORKSPACE} sizes="(min-width: 1024px) 420px, 100vw" />;
  if (part === "Progress") return <ReportCrop className="aspect-[4/5] max-w-sm" sizes="(min-width: 1024px) 384px, 90vw" />;
  if (part === "Practice") return <Shot {...SERMON_LIST} sizes="(min-width: 1024px) 420px, 100vw" />;
  return null;
}

function ValueStack() {
  return (
    <Section className="bg-white">
      <div className="max-w-3xl">
        <Eyebrow>Everything your team needs to grow</Eyebrow>
        <h2 className={`${H2} mb-6 text-[#0f1530]`}>
          An entire preaching development system. <span className="text-slate-400">Not another resource you&apos;ll never use.</span>
        </h2>
        <p className="text-lg leading-relaxed text-slate-600">
          We&apos;ve brought together the frameworks, tools, training, feedback and coaching your church needs to develop preachers intentionally. Instead of building each of these systems yourself, give your team access to an established development ecosystem.
        </p>
      </div>
      <div className="mt-16">
        {VALUE_STACK.map((group, i) => (
          <div key={group.key} className="grid gap-8 border-t border-slate-200 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#4F46E5]">
                0{i + 1} — {group.key}
              </p>
              <h3 className="mt-3 mb-8 text-2xl font-bold leading-snug text-[#0f1530] sm:text-3xl">{group.heading}</h3>
              <StackVisual part={group.key} />
            </div>
            <dl className="grid content-start gap-x-8 gap-y-8 sm:grid-cols-2">
              {group.items.map((item) => (
                <div key={item.name}>
                  <dt className="font-bold text-slate-900">
                    {item.name}
                    {item.ready === false && <InDevelopment />}
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div className="rounded-3xl bg-[#faf8f4] px-6 py-14 text-center">
        <h3 className="mb-4 text-2xl font-extrabold text-[#0f1530] sm:text-3xl">One partnership. An entire development ecosystem.</h3>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
          The resources to prepare better sermons. The feedback to keep improving. The coaching to overcome challenges. And the framework to bring it all together.
        </p>
      </div>
    </Section>
  );
}

// ─── 6. Product ──────────────────────────────────────────────────────────────

// Rehearse and Preach have no screenshots yet, so they say what the tool does instead of showing a mock one.
function Moment({ word, children }: { word: string; children: React.ReactNode }) {
  return (
    <div className="flex aspect-[16/9] flex-col justify-center rounded-xl border border-slate-200 bg-white px-8">
      <p className={`${accent} text-3xl text-[#4F46E5]`}>{word}</p>
      <p className="mt-3 max-w-sm leading-relaxed text-slate-600">{children}</p>
    </div>
  );
}

function Product() {
  const items = [
    { name: "Prepare", body: "Research, organize and develop sermons using a dedicated workspace, proven frameworks and preparation tools.", visual: <Shot {...WORKSPACE} sizes="(min-width: 768px) 540px, 100vw" /> },
    { name: "Rehearse", body: "Practice messages, refine delivery and build confidence before preaching.", visual: <Moment word="Say it out loud first.">Record a run-through inside the sermon, then send it for feedback before Sunday.</Moment> },
    { name: "Preach", body: "Communicate with confidence using a dedicated preaching interface.", visual: <Moment word="Pulpit Mode.">A read-only view of the notes, with the editing tools out of the way.</Moment> },
    { name: "Review", body: "Receive actionable sermon feedback, identify development opportunities and improve with every message.", visual: <ReportCrop className="aspect-[16/9]" sizes="(min-width: 768px) 540px, 100vw" /> },
  ];
  return (
    <Section className="bg-[#f3f4f8]">
      <div className="max-w-3xl">
        <Eyebrow>Powered by PreachingHub</Eyebrow>
        <h2 className={`${H2} mb-6 text-[#0f1530]`}>Give every preacher the tools to do their best work.</h2>
        <p className="text-lg leading-relaxed text-slate-600">
          Every church partnership includes full access to PreachingHub for your licensed preachers. From the first stages of sermon preparation to the final moments of delivery and review, your team has a dedicated environment for developing their messages and improving their craft.
        </p>
      </div>
      <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.name}>
            {item.visual}
            <h3 className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-[#0f1530]">{item.name}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{item.body}</p>
          </article>
        ))}
      </div>
      <p className={`${accent} mx-auto mt-16 max-w-3xl text-center text-2xl leading-snug text-[#0f1530]`}>
        Your preachers don&apos;t just receive training about preaching. They receive tools that help them implement that training every time they preach.
      </p>
    </Section>
  );
}

// ─── 7. Monthly rhythm ───────────────────────────────────────────────────────

const RHYTHM = [
  { title: "Establish a focus.", body: "Each preacher identifies a specific skill or development priority." },
  { title: "Prepare and practice.", body: "Preachers work on their upcoming messages using shared preparation standards, training resources and rehearsal tools." },
  { title: "Receive coaching.", body: "Your team participates in the monthly Preaching Lab. Equip and Partner churches also receive dedicated private coaching time." },
  { title: "Evaluate and improve.", body: "Preachers receive feedback, identify next steps and carry those improvements into their next preaching opportunity." },
];

function Rhythm() {
  return (
    <Section className="bg-white">
      <div className="max-w-3xl">
        <h2 className={`${H2} mb-6 text-[#0f1530]`}>Development that continues long after the training ends.</h2>
        <p className="text-lg leading-relaxed text-slate-600">
          Preaching development isn&apos;t a one-time workshop. It&apos;s a consistent rhythm of preparation, practice, feedback and improvement. Here&apos;s what that rhythm can look like for your church.
        </p>
      </div>
      <ol className="mt-14 grid gap-8 md:grid-cols-4 md:gap-0">
        {RHYTHM.map((r, i) => (
          <li key={r.title} className="border-t-2 border-[#4F46E5] pt-5 md:pr-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Step {i + 1}</p>
            <h3 className="mt-2 mb-2 text-xl font-bold text-[#0f1530]">{r.title}</h3>
            <p className="leading-relaxed text-slate-600">{r.body}</p>
          </li>
        ))}
      </ol>
      <div className="mx-auto mt-16 max-w-2xl text-center">
        <p className="text-xl font-semibold text-[#0f1530]">Every month builds on the last.</p>
        <p className="mt-2 text-lg text-slate-500">Instead of starting over every time someone preaches, you&apos;re establishing a repeatable rhythm that contributes to their long-term development.</p>
      </div>
    </Section>
  );
}

// ─── 8. Coaching ─────────────────────────────────────────────────────────────

const COACHING = [
  { title: "Sermon Development", body: "Work through an upcoming sermon to strengthen its content, structure, clarity, illustrations and application." },
  { title: "Preacher Development", body: "Address a specific communication challenge and establish practical next steps for growth." },
  { title: "Team Development", body: "Help your preaching team establish shared standards, strengthen a common skill or work through a development challenge together." },
  { title: "Sermon Brainstorming", body: "Explore creative approaches to an upcoming sermon, develop a series direction or work through a difficult passage." },
];

function Coaching() {
  return (
    <Section className="bg-[#faf8f4]">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <Eyebrow>Real coaching. Real sermons.</Eyebrow>
          <h2 className={`${H2} mb-6 text-[#0f1530]`}>Not just another conversation about how to preach.</h2>
          <p className="text-lg leading-relaxed text-slate-600">
            Our private coaching sessions are designed to help your preachers make meaningful progress on the actual messages they&apos;re preparing. Rather than giving your team more theoretical information, we help them put what they&apos;re learning into practice.
          </p>
          <p className="mt-8 font-semibold text-slate-900">Flexible coaching. Practical outcomes. Focused on what your team actually needs.</p>
          <p className="mt-2 text-sm text-slate-500">Private coaching is included in Equip and Partner church partnerships.</p>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-slate-500">Your church can use its private coaching time for:</p>
          <dl className="divide-y divide-slate-300/60 border-y border-slate-300/60">
            {COACHING.map((c) => (
              <div key={c.title} className="py-5">
                <dt className="text-xl font-bold text-[#0f1530]">{c.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-slate-600">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

// ─── 9. Pricing ──────────────────────────────────────────────────────────────

function Pricing() {
  return (
    <Section id="pricing" className="bg-white">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Church partnerships</Eyebrow>
        <h2 className={`${H2} mb-6 text-[#0f1530]`}>Invest in the people who communicate God&apos;s Word to your church.</h2>
        <p className="text-lg leading-relaxed text-slate-600">
          Whether you&apos;re developing your first emerging preacher or building an established preaching team, choose the level of support that fits your church.
        </p>
      </div>

      <div className="mt-14 rounded-3xl bg-[#0f1530] p-7 text-white sm:p-12">
        <h3 className="mb-8 text-2xl font-extrabold sm:text-3xl">Every church partnership includes:</h3>
        <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMMON_INCLUSIONS.map((item) => (
            <li key={item.name} className="flex gap-3 leading-snug">
              <span aria-hidden="true" className="font-bold text-indigo-300">✓</span>
              <span>
                {item.name}
                {item.ready === false && <InDevelopment dark />}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-3">
        {PARTNERSHIPS.map((p) => (
          <article key={p.id} aria-label={`${p.name} partnership`} className={`relative flex flex-col rounded-3xl border p-7 sm:p-8 ${p.recommended ? "border-2 border-[#4F46E5] bg-indigo-50/40 shadow-2xl shadow-indigo-200/60" : "border-slate-200 bg-white"}`}>
            {p.recommended && <p className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white">Recommended Partnership</p>}
            <h3 className="text-xl font-extrabold uppercase tracking-wide text-[#0f1530]">{p.name}</h3>
            <p className="mt-1 text-lg font-semibold text-slate-700">{p.tagline}</p>
            <p className="mt-5">
              <span className="text-5xl font-extrabold tracking-tight text-[#0f1530]">${p.price}</span>
              <span className="text-slate-500">/month</span>
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{p.forWho}</p>
            <p className="mt-6 text-sm font-bold text-slate-900">{p.intro}</p>
            <ul className="mt-3 space-y-2.5">
              {p.includes.map((line) => (
                <li key={line} className="flex gap-2.5 text-[15px] leading-snug text-slate-700">
                  <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-6 mb-7 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-500">{p.bestFor}</p>
            <StrategyButton location="pricing" partnership={p.id} variant={p.recommended ? "primary" : "outline"} className="mt-auto w-full">
              Explore {p.name}
            </StrategyButton>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-2xl space-y-1.5 text-center text-sm text-slate-500">
        <p>All prices are per church, billed monthly.</p>
        <p>Additional PreachingHub licenses are available for ${EXTRA_LICENSE_PRICE} per preacher per month.</p>
        <p>Private coaching time renews monthly and does not accumulate.</p>
        <p className="pt-3 text-base text-slate-700">Not sure which partnership is right for your church? We&apos;ll help you determine the right level of support during your free strategy session.</p>
      </div>
    </Section>
  );
}

// ─── 10. Cost and value ──────────────────────────────────────────────────────

const ALONE = ["Research and develop training resources.", "Create your own sermon preparation frameworks.", "Establish assessment and feedback systems.", "Find and manage software for your team.", "Coordinate ongoing development opportunities.", "Personally facilitate training and coaching.", "Maintain the entire development process."];
const TOGETHER = ["Start with an established development blueprint.", "Access ready-to-use frameworks and resources.", "Give preachers a shared preparation environment.", "Provide consistent automated sermon feedback.", "Access ongoing training and group coaching.", "Receive personalized coaching at eligible partnership levels.", "Establish a sustainable rhythm for development."];

function ValueReframe() {
  return (
    <Section className="bg-[#faf8f4]">
      <div className="max-w-3xl">
        <h2 className={`${H2} mb-6 text-[#0f1530]`}>What would it take to build all of this yourself?</h2>
        <p className="text-lg leading-relaxed text-slate-600">
          Developing a preaching team requires more than giving people opportunities to preach. Someone has to establish preparation standards, create training resources, evaluate sermons, identify development priorities, provide coaching and keep the process moving forward. For most churches, that responsibility falls on an already busy lead pastor. PreachingHub brings those systems together in one partnership.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-300/70 p-7">
          <h3 className="mb-5 text-xl font-bold text-slate-500">Building it yourself</h3>
          <ul className="space-y-3.5">
            {ALONE.map((t) => (
              <li key={t} className="flex gap-3 text-slate-500">
                <span aria-hidden="true">–</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-[#4F46E5] bg-white p-7 shadow-xl shadow-indigo-100">
          <h3 className="mb-5 text-xl font-bold text-[#0f1530]">Partnering with PreachingHub</h3>
          <ul className="space-y-3.5">
            {TOGETHER.map((t) => (
              <li key={t} className="flex gap-3 text-slate-800">
                <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 max-w-2xl text-center">
        <p className="text-lg text-slate-600">Starting at ${STARTING_PRICE} per month, give your church the foundation for an entire preaching development system.</p>
        <p className="mt-4 text-2xl font-extrabold text-[#0f1530]">Less time building the system. More time developing the people.</p>
      </div>
    </Section>
  );
}

// ─── 11. Founder and proof ───────────────────────────────────────────────────

function Founder() {
  return (
    <Section className="bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-black">
          <Image src="/images/churches/founder-preaching.jpg" alt="Bryson Breakey preaching" width={1600} height={1141} sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full" />
        </div>
        <figure>
          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#0f1530] text-balance sm:text-4xl">Built by a pastor who understands the responsibility of the pulpit.</h2>
          <blockquote className="space-y-4 text-lg leading-relaxed text-slate-600">
            <p>As a lead pastor, I understand the tension of wanting to develop other preachers while feeling personally responsible for the quality of what happens on Sunday.</p>
            <p>I also understand how difficult it can be to find the time to coach other communicators when you&apos;re preparing your own sermons and leading a church.</p>
            <p>PreachingHub was created to help solve that problem. To give churches a practical, intentional way to develop excellent preachers without requiring the lead pastor to carry every part of that development alone.</p>
            <p className="text-slate-900">Because I believe developing great preachers is one of the most important things we can do for the future of the Church.</p>
          </blockquote>
          <figcaption className="mt-6 font-semibold text-slate-900">— Bryson Breakey, Founder of PreachingHub</figcaption>
        </figure>
      </div>

      {CHURCHES_TESTIMONIALS.length > 0 && (
        <div className="mt-20 border-t border-slate-200 pt-14">
          <h3 className="mb-10 text-center text-sm font-bold uppercase tracking-[0.18em] text-slate-500">From preachers using PreachingHub</h3>
          <div className="grid gap-10 sm:grid-cols-2">
            {CHURCHES_TESTIMONIALS.map((t) => (
              <figure key={t.name}>
                <blockquote className={`${accent} text-xl leading-snug text-[#0f1530]`}>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 flex items-center gap-3 text-sm">
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                    <Image src={t.photo} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-semibold text-slate-900">{t.name}</span>
                    <span className="text-slate-500">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}

// ─── 12. Fit ─────────────────────────────────────────────────────────────────

const FIT = ["You're a lead pastor or ministry leader responsible for developing other preachers.", "You have at least one emerging or established communicator you want to help grow.", "You want to establish greater consistency in preaching quality.", "You're ready to make preaching development an ongoing priority.", "You value biblical faithfulness, communication excellence and individual development.", "You want a sustainable system rather than another one-time training event."];
const NOT_FIT = ["You're looking for someone to write your team's sermons.", "You want immediate results without giving preachers opportunities to practice.", "You're looking for unlimited personal coaching or on-demand sermon reviews.", "Your church isn't ready to invest time or resources into preacher development."];

function Fit() {
  return (
    <Section className="bg-[#f3f4f8]">
      <div className="max-w-3xl">
        <h2 className={`${H2} mb-6 text-[#0f1530]`}>Is PreachingHub right for your church?</h2>
        <p className="text-lg leading-relaxed text-slate-600">Our church partnerships are designed for pastors who are serious about developing the next generation of communicators in their church.</p>
      </div>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="mb-4 text-lg font-bold text-[#0f1530]">This is a great fit if:</h3>
          <ul className="space-y-3.5">
            {FIT.map((t) => (
              <li key={t} className="flex gap-3 text-slate-700">
                <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-bold text-slate-500">This probably isn&apos;t the right fit if:</h3>
          <ul className="space-y-3.5">
            {NOT_FIT.map((t) => (
              <li key={t} className="flex gap-3 text-slate-500">
                <span aria-hidden="true">✕</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className={`${accent} mt-12 max-w-3xl text-xl leading-snug text-[#0f1530]`}>
        You don&apos;t need a large staff or an established preaching team to get started. You just need people worth developing and a desire to develop them intentionally.
      </p>
    </Section>
  );
}

// ─── 13. Strategy session ────────────────────────────────────────────────────

const SAMPLE_PLAN = [
  { when: "Days 1–30", focus: "One clear main idea", steps: ["Assess two emerging preachers", "Agree on shared preparation standards", "One rehearsed message each"] },
  { when: "Days 31–60", focus: "Application that lands", steps: ["First scheduled preaching opportunity", "Feedback using one shared language", "One growth priority per preacher"] },
  { when: "Days 61–90", focus: "Growing responsibility", steps: ["A second opportunity with more weight", "Compare feedback with day 1", "Set the next 90-day priorities"] },
];

function Session() {
  return (
    <Section className="bg-white">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <Eyebrow>Your next step</Eyebrow>
          <h2 className={`${H2} mb-6 text-[#0f1530]`}>Let&apos;s build a development plan for your preaching team.</h2>
          <p className="text-lg leading-relaxed text-slate-600">
            Every church is different. Your team, preaching rhythm, development needs and available resources are unique. That&apos;s why we start with a free, personalized Preaching Team Strategy Session.
          </p>
          <p className="mt-6 mb-3 font-semibold text-slate-900">In this 20-minute conversation, we&apos;ll:</p>
          <ul className="space-y-3">
            {["Understand your current preaching team and development challenges.", "Identify your biggest opportunity for growth.", "Establish what you want to accomplish over the next 90 days.", "Create a personalized preaching team development plan.", "Explore whether a PreachingHub Church Partnership makes sense for your church."].map((t) => (
              <li key={t} className="flex gap-3 text-slate-700">
                <span aria-hidden="true" className="font-bold text-[#4F46E5]">✓</span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 mb-8 font-semibold text-[#0f1530]">You&apos;ll receive your development plan whether or not you decide to partner with us.</p>
          <StrategyButton location="strategy_section">Book My Free Strategy Session</StrategyButton>
          <p className="mt-3 text-sm text-slate-500">20 minutes. Personalized to your church. No obligation.</p>
        </div>

        <figure className="self-center rounded-2xl border border-slate-200 bg-[#faf8f4] p-6 shadow-2xl shadow-slate-900/10 sm:p-8">
          <p className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-900">Illustrative sample · not a real church</p>
          <p className="mt-4 text-2xl font-extrabold tracking-tight text-[#0f1530]">90-Day Preaching Team Development Plan</p>
          <p className="text-sm text-slate-500">Sample Church · 2 emerging preachers</p>
          <ol className="mt-6 space-y-5">
            {SAMPLE_PLAN.map((m) => (
              <li key={m.when} className="border-t border-slate-300/70 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#4F46E5]">{m.when}</p>
                <p className="mt-1 font-bold text-slate-900">{m.focus}</p>
                <ul className="mt-1.5 list-disc pl-5 text-sm leading-relaxed text-slate-600">
                  {m.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </Section>
  );
}

// ─── 14 & 15. FAQ and final CTA ──────────────────────────────────────────────

function Faq() {
  return (
    <Section className="bg-[#faf8f4]">
      <div className="mx-auto max-w-3xl">
        <h2 className={`${H2} mb-10 text-[#0f1530]`}>Questions pastors ask.</h2>
        <div className="divide-y divide-slate-300/60 border-y border-slate-300/60">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl font-normal text-[#4F46E5] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

function FinalCta() {
  return (
    <Section id="final-cta" className="bg-[#0f1530] text-center text-white">
      <h2 className={`${H2} mx-auto mb-6 max-w-3xl`}>Your next great preacher might already be on your team.</h2>
      <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-300">Give them the opportunity, the tools and the development they need to become the preacher they have the potential to be.</p>
      <p className="mt-3 text-lg text-white">You don&apos;t have to build the entire system yourself.</p>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <StrategyButton location="final" variant="white" className="w-full sm:w-auto">
          Book a Free Strategy Session
        </StrategyButton>
        <TrainingButton location="final" variant="outlineDark" className="w-full sm:w-auto" />
      </div>
      <p className="mt-5 text-sm text-slate-400">Church partnerships starting at ${STARTING_PRICE}/month.</p>
    </Section>
  );
}

export function ChurchesPage() {
  return (
    <ChurchActionsProvider>
      <main>
        <Hero />
        <Problem />
        <Reframe />
        <Framework />
        <ValueStack />
        <Product />
        <Rhythm />
        <Coaching />
        <Pricing />
        <ValueReframe />
        <Founder />
        <Fit />
        <Session />
        <Faq />
        <FinalCta />
      </main>
    </ChurchActionsProvider>
  );
}
