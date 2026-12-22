import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

export default function UGCCreatorRatesByPlatform() {
  useSeo({
    title: 'UGC Creator Rates by Platform in 2026 | Claire Coakley',
    description:
      'How much do UGC creators charge by platform in 2026? We break down TikTok, Instagram, and YouTube rates, plus what affects pricing for brands hiring UGC creators.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'UGC Creator Rates by Platform in 2026',
      description:
        'How much do UGC creators charge by platform in 2026? We break down TikTok, Instagram, and YouTube rates, plus what affects pricing for brands hiring UGC creators.',
      datePublished: '2026-08-28',
      dateModified: '2026-08-28',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      url: 'https://clairegracemedia.com/blog/ugc-creator-rates-by-platform-2026',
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
              <span className="section-label">Blog &middot; Platform Pricing</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                UGC Creator Rates by Platform in 2026
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>August 28, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                If you&apos;re planning a UGC campaign in 2026, the first question on your mind is
                probably the same one every brand asks: how much should I actually pay, and does it
                change depending on where the content will live? The short answer is yes — platform
                matters, but it&apos;s rarely the biggest driver of cost. Below, I&apos;ll break down
                realistic UGC creator rates by platform, explain what really moves the price up or
                down, and share timing tips so you can plan a campaign without leaving money on the
                table.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What Factors Affect UGC Creator Rates
                </h2>
                <p className="mb-4">
                  Before diving into platform-by-platform numbers, it helps to understand the
                  variables that shape every quote. The same creator will charge different rates
                  based on:
                </p>
                <ul className="space-y-2 mb-4">
                  {[
                    'Creator experience and portfolio quality',
                    'Niche expertise (beauty, wellness, food, fashion, and fitness tend to command premiums)',
                    'Video length and production complexity',
                    'Usage rights and licensing terms',
                    'Turnaround time and revision rounds',
                    'Whether it is a one-off order or an ongoing retainer',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  Platform is really a secondary factor — it mostly affects format, aspect ratio,
                  and length rather than the base creative rate. Where it does show up is in the
                  repurposing and licensing conversation, which I&apos;ll cover below.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Average Prices by Platform in 2026
                </h2>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  TikTok
                </h3>
                <p className="mb-6">
                  TikTok remains the heart of UGC, and it&apos;s where creators are most comfortable
                  producing. A single 15–30 second vertical video typically runs $100–$250, with
                  packages of three landing around $300–$600. TikTok&apos;s native hooks, trending
                  sounds, and fast edits are second nature to most UGC creators, so you&apos;re
                  generally paying for creative quality, not a steep platform premium.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Instagram Reels
                </h3>
                <p className="mb-6">
                  Instagram Reels pricing mirrors TikTok almost exactly — expect the same $100–$250
                  range per vertical video. Because Reels and TikTok share the same 9:16 format and
                  style, many creators offer a multi-platform package where one video is licensed
                  for both. That&apos;s usually the most cost-effective route, since you&apos;re
                  paying once for creative that works across two channels rather than commissioning
                  separate shoots.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  YouTube Shorts
                </h3>
                <p>
                  YouTube Shorts is a bit of a different beast. The vertical format is the same, but
                  Shorts content often needs slightly longer storytelling and can benefit from a
                  creator who understands YouTube&apos;s algorithm and retention patterns. Expect to
                  pay $150–$300 per video here — a touch more than TikTok or Reels because the
                  production expectations and pacing nuance are higher. If you&apos;re running the
                  same campaign across all three platforms, bundling Shorts with TikTok and Reels
                  is still cheaper than ordering each separately.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Usage Rights and Exclusivity: Where the Real Cost Lives
                </h2>
                <p className="mb-4">
                  Here&apos;s the part most brands underestimate: the platform is rarely what makes
                  a quote expensive — the <strong className="font-semibold">rights</strong> are.
                  A video you can only post organically costs far less than one you can run as a
                  paid ad. Exclusivity adds another layer on top of that.
                </p>
                <ul className="space-y-2 mb-4">
                  {[
                    'Organic-only usage: typically included in the base rate',
                    '30-day paid whitelisting: +20–50%',
                    '3-month paid usage across platforms: +50–100%',
                    '6-month or full buyout: +100–200% or more',
                    'Exclusivity (creator can not reuse the concept for competitors): +15–40%',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  The practical takeaway: decide upfront whether you&apos;re running organic content
                  or paid ads, and for how long. Being clear about usage from the start gets you an
                  accurate quote and avoids burning a creator relationship down the road. For a
                  deeper dive on how rights shape pricing, see my guide on{' '}
                  <Link
                    to="/blog/ugc-content-cost-guide-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    how much UGC content costs in 2026
                  </Link>
                  .
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Seasonal Timing Tips for Campaign Planning
                </h2>
                <p>
                  Timing affects both price and availability. Q4 — the holiday sprint from October
                  through December — is the busiest season for UGC creators, which means higher rates
                  and longer lead times as demand spikes. If you can, book holiday content in the
                  summer to lock in better pricing and your first-choice creators. The same pattern
                  holds around major retail moments like Black Friday and spring product launches.
                  Planning at least three to four weeks ahead gives creators room to shoot, revise,
                  and deliver without rush fees. If you want to see the kind of work that performs
                  during these windows, take a look at my{' '}
                  <Link
                    to="/#portfolio"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    portfolio
                  </Link>
                  .
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Getting a Custom Quote
                </h2>
                <p>
                  Every campaign is different, and the numbers above are a starting point, not a
                  final price. The best way to get an accurate number is to share your goals, the
                  number of videos you need, which platforms you&apos;re targeting, and your usage
                  plans. If you&apos;re ready to talk specifics, check out what I offer on my{' '}
                  <Link
                    to="/#services"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    services page
                  </Link>{' '}
                  or reach out directly through my{' '}
                  <Link
                    to="/#contact"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    contact page
                  </Link>{' '}
                  — I&apos;m happy to put together a tailored quote for your next launch.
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
                    q: 'Why are UGC creator rates different by platform?',
                    a: 'The base creative rate is fairly consistent, but each platform has its own format and pacing expectations. YouTube Shorts, for example, often demands longer, more retentive storytelling, which is why it can cost slightly more than a standard TikTok or Reels video.',
                  },
                  {
                    q: 'Is it cheaper to run one video across multiple platforms?',
                    a: 'Almost always. Many creators offer multi-platform packages that license a single video for TikTok, Reels, and Shorts together, which is far more cost-effective than commissioning three separate shoots.',
                  },
                  {
                    q: 'Do usage rights cost more than the video itself?',
                    a: 'They can. Paid advertising and long-term licensing rights are the biggest variables in UGC pricing, often adding 50–200% on top of the base rate. Clarify usage upfront to avoid surprises.',
                  },
                  {
                    q: 'When should I book a UGC creator to get the best rate?',
                    a: 'Book outside peak seasons. Q4 and major retail moments drive rates and lead times up, so planning three to four weeks ahead — or booking holiday content during the summer — gives you better pricing and your first-choice creators.',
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