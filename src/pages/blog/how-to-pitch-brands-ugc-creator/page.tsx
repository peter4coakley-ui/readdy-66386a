import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const FAQS = [
  {
    q: 'Do I need a big following to get UGC work?',
    a: 'No. UGC is about the content you create, not the audience you have. Brands buy your videos to run as ads on their own channels, so a polished, on-brand clip matters far more than follower count. A 3 to 5 video portfolio that shows your niche is enough to start pitching.',
  },
  {
    q: 'How many brands should I pitch per week?',
    a: 'Aim for a steady, personalized rhythm rather than a mass blast. Ten to fifteen genuinely researched pitches a week is a realistic starting pace. Quality beats volume every time — a short email that references the brand\u2019s actual product will outperform 100 generic copies.',
  },
  {
    q: 'What should I charge for a UGC video?',
    a: 'For a new creator delivering a single organic video, roughly $100 to $250 is a common starting range, with more for paid-ad usage rights or exclusivity. Bundle two or three videos to raise your total project value without inflating your single-video rate.',
  },
  {
    q: 'How long should a pitch email be?',
    a: 'Short. Four to six sentences plus a link to your portfolio is plenty. Brands skim inboxes, so lead with why you\u2019re a fit, show one proof point, and give a clear next step.',
  },
];

export default function HowToPitchBrandsUgcCreator() {
  useSeo({
    title: 'How to Pitch Brands as a UGC Creator | Get Replies',
    description:
      'Want brands to say yes? Learn how to pitch UGC collabs with a template, what to charge, and the mistakes that get creators ignored.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How to Pitch Brands as a UGC Creator: Templates That Get Replies',
      description:
        'Want brands to say yes? Learn how to pitch UGC collabs with a template, what to charge, and the mistakes that get creators ignored.',
      datePublished: '2026-09-29',
      dateModified: '2026-09-29',
      author: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      url: 'https://clairegracemedia.com/blog/how-to-pitch-brands-ugc-creator',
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
              <span className="section-label">Blog &middot; Pitching</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                How to Pitch Brands as a UGC Creator: Templates That Get Replies
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Grace Media</span>
                <span className="text-foreground-300">&middot;</span>
                <span>September 29, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                Learning how to pitch brands as a UGC creator is the difference between waiting for
                work to find you and building a pipeline you control. When I started out in lifestyle
                and wellness content, I sent pitches that went nowhere — until I understood that a
                good pitch isn&apos;t a request, it&apos;s a tiny proposal. Here&apos;s the exact
                approach I wish someone had handed me on day one.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Where to Find Brands That Pay for UGC
                </h2>
                <p className="mb-4">
                  Start where your content already lives. Brands in your niche — beauty, wellness,
                  lifestyle, food, fitness — are the easiest yes because they can immediately picture
                  your video on their feed.
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'Your own feed — the brands you already use and love are warm leads, since you can speak to their product authentically.',
                    'Creator marketplaces — platforms like Billo, Insense, and JoinBrands list paid UGC briefs and are great for your first paid gigs.',
                    'Direct outreach — DM or email a brand\u2019s social or marketing team, or find the right contact on LinkedIn.',
                    'Smaller and newer brands — they\u2019re often more responsive, move faster, and are hungry for content.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-check-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What to Include in a Short, Effective Pitch
                </h2>
                <p className="mb-4">
                  Brands skim. Your pitch needs to answer three questions fast: who you are, why this
                  brand, and what happens next. Every strong pitch covers:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'A personal opening — name the specific product or campaign you\u2019re reacting to, so it never reads like a copy-paste.',
                    'One line on who you are — your niche and the platforms you create for.',
                    'A link to your portfolio or a couple of sample videos — proof beats claims.',
                    'A concrete offer — propose 2 to 3 video concepts or a simple package so the brand can say yes easily.',
                    'A clear, low-friction next step — invite them to reply or book a quick call.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-check-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  A Copy-Paste Pitch Template
                </h2>
                <p className="mb-4">
                  Here&apos;s a template you can adapt. Keep it under 120 words and swap the
                  placeholders for real details.
                </p>
                <div className="rounded-xl p-5 md:p-6 border border-background-200/70 bg-background-50">
                  <p className="text-sm md:text-base leading-relaxed text-foreground-700">
                    Hi [Name],
                    <br />
                    <br />
                    I&apos;m [Your Name], a [niche] UGC creator making short-form video for TikTok
                    and Instagram Reels. I recently tried [specific product] and love how it fits
                    [use case], so I&apos;d love to create [2–3 concepts, e.g. a morning-routine clip
                    and an unboxing] for [Brand].
                    <br />
                    <br />
                    Here&apos;s my portfolio: [link]. If it&apos;s a fit, I can send concepts and
                    pricing this week — just let me know the best email.
                    <br />
                    <br />
                    Thanks,
                    <br />
                    [Your Name]
                  </p>
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Set Your Rates
                </h2>
                <p className="mb-4">
                  Don&apos;t be caught off guard when the reply is &quot;what are your rates?&quot;
                  Have a number ready. For a first paid organic video, roughly{' '}
                  <strong>$100 to $250</strong> is a realistic starting range. Charge more when a
                  brand wants paid-ad usage rights, whitelisting, or exclusivity.
                </p>
                <p>
                  Present it confidently and package it: offer a two- or three-video bundle so the
                  brand has an upgrade option. If their budget is lower, reduce the scope rather than
                  your rate. For a deeper breakdown, my guide on{' '}
                  <Link
                    to="/blog/how-much-to-charge-for-ugc"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    how much to charge for UGC
                  </Link>{' '}
                  walks through it step by step.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Common Pitch Mistakes That Get You Ignored
                </h2>
                <p className="mb-4">
                  Most silence comes down to a handful of avoidable errors:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'Generic copy-paste pitches with no mention of the brand\u2019s actual product.',
                    'Leading with your follower count instead of your content quality.',
                    'Long, rambling emails with no clear ask or next step.',
                    'No portfolio link — brands can\u2019t hire what they can\u2019t see.',
                    'Following up too few times — a polite nudge a week later often gets the reply.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-close-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Keep Building While You Pitch
                </h2>
                <p>
                  Pitching works best when it runs alongside a growing portfolio. While you wait for
                  replies, keep creating samples, tighten your niche, and gather testimonials. Every
                  project makes the next pitch easier — and if you&apos;re still early, my guide on{' '}
                  <Link
                    to="/blog/how-to-become-a-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    how to become a UGC creator
                  </Link>{' '}
                  covers building that foundation. For a full picture of what a brand expects on the
                  other side of the table, see the{' '}
                  <Link
                    to="/faq"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    FAQ
                  </Link>{' '}
                  or explore my{' '}
                  <Link
                    to="/beauty-skincare-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    beauty &amp; skincare UGC work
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
            </section>

            <div className="mt-16 text-center">
              <p className="text-foreground-600 mb-4">
                Prefer to skip the pitching and work with a creator directly?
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