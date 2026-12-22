import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const META_DESCRIPTION =
  'What should brands track when they run UGC? Learn which metrics show whether creator content is working, how to read them, and what to test next.';

const GOALS = [
  {
    goal: 'Awareness',
    question: 'Did people stop and watch?',
    detail:
      'Judge this on how long people stay, not on how many saw it. Reach tells you the algorithm served it; watch time tells you whether it deserved to be served.',
  },
  {
    goal: 'Consideration',
    question: 'Did it make someone think about buying?',
    detail:
      'Saves, shares and genuine comments are the signals here. If people are saving the video to come back to, your product entered the decision process.',
  },
  {
    goal: 'Traffic',
    question: 'Did it send people to the site?',
    detail:
      'Click-through rate on the link, then what happened once they landed. A high click rate into a bouncing landing page is a landing page problem, not a creator problem.',
  },
  {
    goal: 'Conversion',
    question: 'Did somebody buy?',
    detail:
      'Code redemptions, add-to-cart and purchases — read together with what you paid, not on their own.',
  },
];

const METRICS = [
  {
    group: 'Attention',
    icon: 'ri-eye-line',
    metrics: [
      {
        name: 'Three-second views',
        read: 'The first filter. If people leave inside three seconds, the hook is the problem — not the product, not the creator.',
      },
      {
        name: 'Average watch time',
        read: 'How long people stay on average. Short videos flatter this number, so only compare it against videos of the same length.',
      },
      {
        name: 'Hold rate',
        read: 'The share of viewers still watching at a chosen point — often the end. This is the cleanest signal that pacing worked.',
      },
    ],
  },
  {
    group: 'Engagement quality',
    icon: 'ri-heart-3-line',
    metrics: [
      {
        name: 'Saves',
        read: 'The strongest non-purchase signal on TikTok and Reels. A save means "I might need this later" — that is intent, not politeness.',
      },
      {
        name: 'Shares',
        read: 'Someone spent their own social capital on your video. When shares are high and saves are low, the video is entertaining but not useful.',
      },
      {
        name: 'Comments',
        read: 'Read them, do not just count them. Questions about price, shipping or ingredients are buying signals. Emoji-only threads are not.',
      },
    ],
  },
  {
    group: 'Traffic',
    icon: 'ri-arrow-right-up-line',
    metrics: [
      {
        name: 'Click-through rate',
        read: 'Clicks divided by views. Compare it against your own past UGC posts on the same platform — never against a number you saw in a screenshot.',
      },
      {
        name: 'Landing page sessions',
        read: 'Did the clicks actually arrive? If sessions are far below clicks, the link, the redirect or the load speed is eating your traffic.',
      },
    ],
  },
  {
    group: 'Conversion',
    icon: 'ri-shopping-bag-3-line',
    metrics: [
      {
        name: 'Code redemptions',
        read: 'The simplest attribution you can build. A dedicated code per creator or per video gives you a clean answer with no analytics setup.',
      },
      {
        name: 'Add-to-cart',
        read: 'An earlier, noisier signal that still arrives before purchase. Useful when volume is too low for purchase data to mean anything.',
      },
      {
        name: 'Purchases and blended cost',
        read: 'Revenue against total spend across the whole test, not just the creator fee. Production, usage rights and any media spend belong in the same sum.',
      },
    ],
  },
];

const DONT = [
  {
    title: 'Judging on views alone',
    detail:
      'Views measure distribution, and distribution is largely the platform\'s decision. A video with modest views and strong saves can outperform a high-view video that nobody acts on.',
  },
  {
    title: 'Comparing a creator\'s organic post to a polished ad',
    detail:
      'They are not the same product. One lives in a feed between friends, the other interrupts a video. Different placement, different expectation, different result.',
  },
  {
    title: 'Changing several variables at once',
    detail:
      'If you change the hook, the length and the call to action together, you have learned that something worked. You have not learned what to keep.',
  },
  {
    title: 'Treating one video as a trend',
    detail:
      'A single result could be the hook, the day it posted, or the audience the algorithm happened to pick. One data point is an anecdote.',
  },
];

const FAQS = [
  {
    q: 'How long should a UGC test run before I judge it?',
    a: 'Long enough to collect more than a handful of results, which depends on your account size and how often you post. The practical rule: judge on the pattern across several videos in the same format, not on the first one. A very small account and a large one will need different windows, so there is no universal number of days.',
  },
  {
    q: 'What is a good average watch time?',
    a: 'There is no meaningful universal answer, because it depends on the format, the length and the platform. What matters is your own baseline: if your past routine videos hold viewers longer into the video than your past product demos, then a new demo that beats your demo baseline is a win even if the raw number looks small.',
  },
  {
    q: 'Should UGC also run as paid ads?',
    a: 'Often yes, but measure it separately. Organic performance tells you whether the creative earns attention in a feed. Paid performance tells you whether it converts when it interrupts someone. A video can be strong at one and weak at the other, and blending the two hides that.',
  },
  {
    q: 'How many variations should I order?',
    a: 'Enough to compare, few enough to control. Two or three variations of one concept — a different hook, a different opening shot, a different call to action — will teach you more than one polished video, because you can tell which change moved the number.',
  },
];

export default function MeasureUgcPerformance() {
  useSeo({
    title: 'How to Measure UGC Performance: Metrics That Matter',
    description: META_DESCRIPTION,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How to Measure UGC Performance: Metrics That Actually Matter',
      description: META_DESCRIPTION,
      datePublished: '2026-10-28',
      dateModified: '2026-10-28',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      mainEntityOfPage: 'https://clairegracemedia.com/blog/measure-ugc-performance',
      url: 'https://clairegracemedia.com/blog/measure-ugc-performance',
    },
  });

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main className="pt-28 pb-20 md:pt-32 md:pb-24">
        <article className="container">
          <div className="max-w-3xl mx-auto">
            <header className="mb-12">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors duration-200 mb-6"
              >
                <i className="ri-arrow-left-line" />
                Back to Blog
              </Link>
              <span className="section-label">Blog &middot; Strategy</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                How to Measure UGC Performance: Metrics That Actually Matter
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>October 28, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                Start with the goal, then pick the one or two metrics that match it. If the campaign
                was for attention, track three-second views, average watch time and hold rate. For
                consideration, track saves, shares and real comments. For traffic, track
                click-through rate and landing page sessions. For sales, track code redemptions,
                add-to-cart and purchases. Then compare the result against your own past posts on the
                same platform — not against a benchmark someone posted online — and change one
                variable at a time so you know what caused the difference.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Decide the Goal Before You Look at a Number
                </h2>
                <p className="mb-4">
                  The most common measurement mistake is not picking the wrong metric. It is picking
                  four of them at once. A single video cannot be judged on awareness, consideration,
                  traffic and conversion simultaneously, because those goals pull creative in
                  different directions. A hook built to stop a scroll looks different from a video
                  built to explain a product, which looks different from one built to send someone to
                  a link.
                </p>
                <div className="space-y-4">
                  {GOALS.map((item) => (
                    <div
                      key={item.goal}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                        <h3 className="font-display text-lg font-bold text-foreground-950">
                          {item.goal}
                        </h3>
                        <span className="text-sm text-primary-600 font-medium">{item.question}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  Write the goal down before the brief goes out. If you decide what success looks
                  like after the video arrives, you will end up measuring whatever happens to look
                  good.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  The Metrics That Match Each Goal
                </h2>
                <p className="mb-4">
                  Each group below answers a different question. Read only the group that matches
                  the goal you set — the rest is noise for this campaign.
                </p>
                <div className="space-y-6">
                  {METRICS.map((group) => (
                    <div key={group.group}>
                      <h3 className="font-display text-xl font-bold mb-3 text-foreground-950 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-sm">
                          <i className={group.icon} />
                        </span>
                        {group.group}
                      </h3>
                      <div className="space-y-3">
                        {group.metrics.map((metric) => (
                          <div
                            key={metric.name}
                            className="rounded-xl p-4 border border-background-200/70 bg-background-50"
                          >
                            <p className="font-semibold text-foreground-950 text-sm mb-1">
                              {metric.name}
                            </p>
                            <p className="text-sm leading-relaxed text-foreground-600">
                              {metric.read}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  One rule that applies across all four groups: read the metric that is closest to
                  the money first, and work backwards only if it looks wrong. If purchases are fine,
                  you do not need to explain the watch time.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Set Your Baseline From Your Own Content First
                </h2>
                <p className="mb-4">
                  Before you judge a creator&apos;s video, you need something honest to judge it
                  against. That something is your own account: the last several organic posts, and
                  the paid creative you have already run. Those numbers already exist, they already
                  reflect your audience, and nobody had to publish a benchmark for you to have them.
                </p>
                <p className="mb-4">
                  A workable version of this: take your previous five to ten posts in the same
                  format, write down the same two or three metrics for each, and note the rough
                  middle of that range. That is your baseline. Now the new UGC video has something to
                  beat that is not a stranger&apos;s screenshot.
                </p>
                <p>
                  Then isolate. If you change the creator, the hook, the length and the call to
                  action at the same time, a better result tells you the combination worked — and
                  nothing about which part to repeat. Change one thing, keep everything else as close
                  to the previous round as you can, and the difference becomes information you can
                  actually brief with next time.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Compare Like With Like
                </h2>
                <p className="mb-4">
                  A number only means something next to a comparable number. Four things need to
                  match before the comparison is fair:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'The same placement — a TikTok feed and an in-feed ad are different environments.',
                    'The same audience — retargeting warm buyers is not the same test as reaching cold ones.',
                    'The same length — average watch time moves with video length, so a fifteen-second clip will always look better on that metric than a sixty-second one.',
                    'The same call to action — "link in bio" and "comment LINK" produce different behaviour, and neither can be compared to a video with no ask at all.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-check-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  This is also why short-form content gets misjudged so often. A video posted at a
                  different hour, on a different platform, at a different length, with a different
                  ask, is not a comparison — it is two separate anecdotes sitting next to each other.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Read the Creative, Not Just the Number
                </h2>
                <p className="mb-4">
                  The dashboard tells you something happened. The video tells you why. Watch it back
                  with the result in front of you and look at four things:
                </p>
                <p className="mb-4">
                  <strong className="text-foreground-950">The first frame and the hook.</strong> If
                  three-second views are the weak point, the opening is the suspect — the first
                  sentence, the first visual, the text on screen in the first second.{' '}
                  <strong className="text-foreground-950">Pacing.</strong> If people leave in the
                  middle rather than the beginning, something is dragging: a long setup, a slow
                  product reveal, a section that could be cut.
                </p>
                <p className="mb-4">
                  <strong className="text-foreground-950">How early the product appears.</strong> A
                  product that shows up at second twenty-five is competing with everything before it.
                  And{' '}
                  <strong className="text-foreground-950">whether the call to action matches the
                  goal.</strong> If you asked for saves but the video ends with "link in bio," you
                  have measured the wrong thing — the creative was never built to produce the metric
                  you are now judging it on.
                </p>
                <p>
                  This is where having a creator who also edits matters. Because I shoot and edit
                  every deliverable myself, a note like "the hook needs to land in the first second"
                  goes straight into the next cut instead of through a production team. There is no
                  agency or middleman translating the feedback — which makes a variation test
                  noticeably cleaner to read.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What Not to Do
                </h2>
                <div className="space-y-4">
                  {DONT.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold mb-2 text-foreground-950 flex items-start gap-2">
                        <span className="w-6 h-6 mt-0.5 flex-shrink-0 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs">
                          <i className="ri-close-line" />
                        </span>
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Brief the Next Round
                </h2>
                <p className="mb-4">
                  Measurement is only worth the effort if it changes what you ask for next. Two
                  habits make that happen.
                </p>
                <p className="mb-4">
                  First, ask for the specific variation you want to test rather than "something
                  similar but better." "Same routine, but open on the product on the counter instead
                  of on you waking up" is a brief a creator can execute. "Make it pop more" is not.
                  Second, keep the deliverables identical otherwise — same length, same format, same
                  platform, same call to action — or you have changed the test.
                </p>
                <p>
                  Then close the loop: tell the creator what happened. Not just the wins, the numbers
                  and what you think caused them. A creator who knows that the unboxing opener held
                  viewers longer than the voiceover opener can build on that deliberately. This is
                  the whole reason a{' '}
                  <Link
                    to="/blog/how-to-brief-ugc-creator-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    clear brief
                  </Link>{' '}
                  pays for itself twice — once on the first round, and again on the second.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How My Work Fits This
                </h2>
                <p className="mb-4">
                  I&apos;m a fashion, lifestyle and wellness content creator based in Maryland, with over a
                  year of short-form experience, primarily on TikTok. My niches are lifestyle,
                  wellness, clean-ingredient food, beauty, fitness, everyday products and fashion —
                  and I&apos;ve made content for Clean Simple Eats, SkinnyPop Popcorn, Garnier
                  SkinActive and L&apos;Oréal Paris.
                </p>
                <p className="mb-4">
                  What that means for measurement is simple: the deliverables are consistent and
                  comparable. Organic UGC videos for{' '}
                  <Link
                    to="/"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    TikTok and Instagram Reels
                  </Link>
                  , vertical and platform-native. Product demos and reviews, including unboxings,
                  tutorials and before-and-after content. Voiceover and narrated lifestyle videos —
                  morning routines, GRWM, day-in-the-life. Each one shot and edited by me, which
                  means variations of the same concept stay genuinely comparable instead of drifting
                  in style between rounds.
                </p>
                <p>
                  That consistency is the quiet advantage of working directly with a creator. If you
                  are weighing the cost side of this, the{' '}
                  <Link
                    to="/blog/ugc-content-cost-guide-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    UGC content cost guide
                  </Link>{' '}
                  breaks down what goes into a quote, and if you are still deciding between formats,
                  {' '}
                  <Link
                    to="/blog/ugc-vs-influencer-marketing"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    UGC vs influencer marketing
                  </Link>{' '}
                  covers when each one earns its budget.
                </p>
              </section>
            </div>

            <section className="mt-16">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-foreground-950">
                FAQ
              </h2>
              <div className="space-y-4">
                {FAQS.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                  >
                    <h3 className="font-display text-lg font-bold mb-2 text-foreground-950">
                      {faq.q}
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground-600">{faq.a}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-foreground-500">
                More brand questions are answered on the{' '}
                <Link
                  to="/faq"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  FAQ page
                </Link>
                , and you can browse every guide on the{' '}
                <Link
                  to="/blog"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  blog
                </Link>
                .
              </p>
            </section>

            <div className="mt-16 text-center">
              <p className="text-foreground-600 mb-4">
                Want a set of variations you can actually compare? I&apos;m currently accepting
                collaborations and usually respond within 24 to 48 hours — email{' '}
                <a
                  href="mailto:clairegrace.ugc@gmail.com"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  clairegrace.ugc@gmail.com
                </a>{' '}
                or use the contact form on my{' '}
                <Link
                  to="/#contact"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  home page
                </Link>
                .
              </p>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-500 text-background-50 font-medium hover:bg-primary-600 transition-colors duration-200 whitespace-nowrap"
              >
                Work with me
                <i className="ri-arrow-right-line" />
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}