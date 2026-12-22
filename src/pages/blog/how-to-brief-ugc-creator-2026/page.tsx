import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

export default function HowToBriefUGCCreator() {
  useSeo({
    title: 'How to Brief a UGC Creator in 2026 | Claire Coakley',
    description:
      "Not sure how to brief a UGC creator? We break down what to include, red flags to avoid, and how to set your campaign up for high-converting results in 2026.",
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How to Brief a UGC Creator in 2026 | Brand Guide',
      description:
        "Not sure how to brief a UGC creator? We break down what to include, red flags to avoid, and how to set your campaign up for high-converting results in 2026.",
      datePublished: '2026-08-29',
      dateModified: '2026-08-29',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      url: 'https://clairegracemedia.com/blog/how-to-brief-ugc-creator-2026',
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
              <span className="section-label">Blog &middot; Briefing Guide</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                How to Brief a UGC Creator in 2026 | Brand Guide
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>August 29, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                You can hire the most talented UGC creator on the internet, but if your brief is
                vague, you&apos;ll get vague content back. A clear brief is the single most
                underrated lever in a UGC campaign — it&apos;s the difference between content that
                flops and content that actually converts. In this guide, I&apos;ll walk you through
                exactly what to include in a UGC brief, the mistakes that quietly kill campaigns,
                and how to scale your process without losing quality.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Why a Clear Brief Is the Secret to High-Converting UGC
                </h2>
                <p>
                  UGC creators aren&apos;t mind readers. They bring the authenticity and
                  short-form storytelling, but they can only channel that energy when they know what
                  success looks like to you. A good brief removes guesswork: it tells the creator
                  who the audience is, what problem the product solves, and what action you want the
                  viewer to take. When that&apos;s locked in, the creator can spend their energy on
                  the hook, the pacing, and the delivery instead of guessing at your brand voice.
                  Vague briefs produce safe, generic content — and generic content is exactly what
                  audiences scroll past.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What to Include in a UGC Brief
                </h2>
                <p className="mb-4">
                  A strong brief covers seven core areas. You don&apos;t need a novel — just enough
                  clarity that a creator could produce the video without asking a single follow-up
                  question.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Brand Overview
                </h3>
                <p className="mb-6">
                  One or two sentences on who you are, what you sell, and who you serve. Include
                  your tone of voice — playful, premium, minimal, educational — so the creator knows
                  how the content should <em>feel</em>, not just what it should say.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Product Details
                </h3>
                <p className="mb-6">
                  What the product does, the three most important benefits, and any must-mention
                  features. If there&apos;s a specific claim, ingredient, or result you want
                  highlighted, say so plainly — creators can&apos;t guess which selling point
                  matters most to you.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Talking Points
                </h3>
                <p className="mb-6">
                  A short bullet list of the key messages to hit, plus anything to avoid (off-limits
                  claims, competitor mentions, restricted phrasing). This is where compliance and
                  brand safety live, so don&apos;t leave it out.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Creative Direction
                </h3>
                <p className="mb-6">
                  Share examples of the style you love — links to reference videos, your mood board,
                  or a couple of past winners. Include the hook style you prefer (question-based,
                  before-and-after, testimonial-style) and any audio or lighting preferences.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Platform Specs
                </h3>
                <p className="mb-6">
                  Which platform the video is for, the aspect ratio (9:16 for TikTok and Reels),
                  the target length, and whether it needs captions, text overlays, or a specific
                  ending screen.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Deliverables
                </h3>
                <p className="mb-6">
                  Exactly what you&apos;re paying for — the number of videos, any variations or
                  alternate hooks, raw footage if included, and the file formats you expect back.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Timeline
                </h3>
                <p>
                  The deadline, how many revision rounds are included, and the expected turnaround
                  on each round. This sets expectations on both sides and prevents the awkward
                  &quot;is it done yet?&quot; back-and-forth.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Common Mistakes Brands Make When Briefing Creators
                </h2>
                <ul className="space-y-2 mb-4">
                  {[
                    'Writing a brief that is either one line or a 10-page novel — neither helps',
                    'Listing features instead of benefits (what it is vs. why the viewer cares)',
                    'Skipping usage rights and exclusivity, then scrambling after the fact',
                    'Not sharing examples of the style they actually want',
                    'Leaving the target audience undefined so the creator defaults to generic',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Red Flags That Signal a Brief Is Too Vague
                </h2>
                <p className="mb-4">
                  If you&apos;re writing the brief, watch for these warning signs that you&apos;re
                  leaving too much to interpretation:
                </p>
                <ul className="space-y-2 mb-4">
                  {[
                    'You used the phrase "just make it fun" without explaining what fun means here',
                    'The creator would have to ask what the product does to complete the video',
                    'There is no stated goal (awareness, sales, app installs, engagement)',
                    'You can not name the specific action you want the viewer to take',
                    'No reference examples or style direction are provided',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  If more than one of these applies, tighten the brief before you send it. A little
                  more thought up front saves you from paying for revisions — or worse, content you
                  can&apos;t use at all.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Review and Give Feedback on UGC Drafts
                </h2>
                <p>
                  Feedback is where great briefs either hold up or fall apart. Be specific and
                  actionable: instead of &quot;make it punchier,&quot; say &quot;the hook lands at
                  three seconds — can we move the product reveal to the first two?&quot; Point to
                  timestamps, reference the brief&apos;s talking points, and focus on one round of
                  consolidated notes rather than dribbling edits across a week. Creators can iterate
                  fast when feedback is clear and grouped, so batch your notes and keep the tone
                  collaborative — you hired them for their judgment, so leave room for their
                  creative read.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Scale UGC Campaigns with Multiple Creators
                </h2>
                <p className="mb-4">
                  Once you&apos;ve nailed a single creator workflow, scaling is mostly about
                  systemizing what worked. Build a reusable brief template with your brand overview,
                  talking points, and spec blocks locked in, then swap only the product and creative
                  direction per campaign. Keep a library of your top-performing reference videos so
                  every new creator gets the same quality bar from day one. And consider a
                  coordinator or a clear point person for feedback so notes stay consistent across
                  five creators instead of five different voices.
                </p>
                <p>
                  If you&apos;re ready to put this into practice, take a look at my{' '}
                  <Link
                    to="/#services"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    services
                  </Link>{' '}
                  to see how I approach UGC, or check out my{' '}
                  <Link
                    to="/#portfolio"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    portfolio
                  </Link>{' '}
                  for real examples. Not sure how to find the right creator in the first place? My
                  guide on{' '}
                  <Link
                    to="/blog/how-to-find-ugc-creator-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    how to find a UGC creator
                  </Link>{' '}
                  covers that step, and my breakdown of{' '}
                  <Link
                    to="/blog/ugc-content-cost-guide-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    UGC content costs
                  </Link>{' '}
                  will help you budget it. Questions? Reach out through my{' '}
                  <Link
                    to="/#contact"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    contact page
                  </Link>
                  .
                </p>
              </section>
            </div>

            <section className="mt-16">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-foreground-950">
                FAQ
              </h2>
              <div className="space-y-4">
                {[
                  {
                    q: 'How long should a UGC brief be?',
                    a: 'Aim for one to two pages. Long enough to cover brand overview, talking points, creative direction, specs, deliverables, and timeline — short enough that a creator can read it in five minutes and start shooting without follow-up questions.',
                  },
                  {
                    q: 'What is the most important part of a UGC brief?',
                    a: 'The goal and the target audience. When a creator understands exactly what action you want the viewer to take and who they are speaking to, every other creative decision flows from that. Features and specs matter, but they are secondary to purpose.',
                  },
                  {
                    q: 'How many revisions should a brand get from a UGC creator?',
                    a: 'Most UGC creators include one to two revision rounds in the base rate. Additional rounds typically cost extra, so consolidate your feedback and be specific with timestamps to make the included rounds count.',
                  },
                  {
                    q: 'Should I ask for raw footage in the brief?',
                    a: 'If you plan to edit variations or run paid ads, yes — specify raw footage in the deliverables section upfront. Raw footage and expanded usage rights often cost more, so clarify it before the creator quotes, not after.',
                  },
                ].map((faq) => (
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
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}