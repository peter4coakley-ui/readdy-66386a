import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

export default function UgcVsInfluencerMarketing() {
  useSeo({
    title: 'UGC vs Influencer Marketing | Claire Coakley',
    description:
      'UGC vs influencer marketing: which gives your brand better ROI? A UGC creator breaks down cost, trust, and when to use each for your campaigns.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: "UGC vs Influencer Marketing: What's the Difference for Your Brand?",
      description:
        'UGC vs influencer marketing: which gives your brand better ROI? A UGC creator breaks down cost, trust, and when to use each for your campaigns.',
      datePublished: '2026-09-14',
      dateModified: '2026-09-14',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      url: 'https://clairegracemedia.com/blog/ugc-vs-influencer-marketing',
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
                UGC vs Influencer Marketing: What&apos;s the Difference for Your Brand?
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>September 14, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                UGC and influencer marketing both get thrown around in the same breath, but
                they&apos;re two very different tools — and confusing them can quietly bleed your
                budget. One is about borrowing an audience, the other is about creating authentic
                ad-ready content. Here&apos;s the honest breakdown of how they differ, what each
                actually costs, and when to reach for which.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What UGC Actually Is (vs. Traditional Influencer Marketing)
                </h2>
                <p>
                  At the core, the difference comes down to what you&apos;re buying. An{' '}
                  <strong>influencer</strong> is paid for their <em>reach</em> — you&apos;re
                  essentially renting their follower base to get your product in front of a warm,
                  trusting audience. The content lives on their channel, and its value is tied to
                  their personal brand and how many eyeballs it can draw.
                </p>
                <p>
                  A <strong>UGC creator</strong>, by contrast, is paid for the <em>content itself</em>.
                  We create authentic, short-form videos that look and feel like organic user posts,
                  but the footage is handed over to <em>you</em> to run as paid ads, drop on your
                  product pages, or repost across your own channels. There&apos;s no follower
                  requirement and no expectation that it reaches anyone on our own pages — the point
                  is that you own an ad-ready asset.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Key Differences: Cost, Reach, Trust, and Ownership
                </h2>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Cost
                </h3>
                <p className="mb-6">
                  Influencers with large followings can charge thousands — even tens of thousands —
                  per post, because you&apos;re paying for their audience size and engagement rate.
                  UGC creators charge for deliverables, so a solid ad-ready video is often a
                  fraction of the price. For the same budget, you can typically get multiple UGC
                  videos you fully own rather than a single fleeting influencer post.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Reach
                </h3>
                <p className="mb-6">
                  Influencer reach is borrowed and immediate — a post goes to their followers today,
                  then fades as the algorithm moves on. UGC reach is earned and compounding — you
                  run the content as ads, so it scales with whatever budget you feed it and keeps
                  working for as long as you let it.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Trust
                </h3>
                <p className="mb-6">
                  Influencer content carries trust through the creator&apos;s relationship with their
                  audience. UGC builds trust through authenticity — because it looks like a genuine
                  recommendation from a real person rather than a polished brand spot, it often
                  outperforms traditional ads in both click-through and conversion.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                  Ownership Rights
                </h3>
                <p>
                  With influencers, you typically buy a limited window of usage — the post lives on
                  their feed and you may only get temporary rights to repurpose it. With UGC, you
                  negotiate usage rights up front and own the asset outright, so you can run it as an
                  ad, whitelist it, and reuse it across platforms without paying again and again.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  When a Brand Should Use UGC
                </h2>
                <ul className="space-y-2 mb-4">
                  {[
                    'Running paid ads — UGC-style creatives consistently beat polished ads',
                    'Filling product pages with authentic reviews and demos',
                    'Building a library of social proof you fully own',
                    'Testing new hooks and angles cheaply before scaling spend',
                    'Working with a tight budget that still needs high-converting content',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  If your goal is conversion, ownership, and scalable ad creative, UGC is almost
                  always the smarter first move. You can see examples of the kind of ad-ready
                  content I create in my{' '}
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
                  When an Influencer Makes More Sense
                </h2>
                <ul className="space-y-2">
                  {[
                    'Launching to a specific, well-matched niche audience quickly',
                    'Building brand awareness and top-of-funnel buzz',
                    'Borrowing credibility through a trusted creator endorsement',
                    'Driving traffic to a live event, drop, or time-sensitive campaign',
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
                  How Brands Combine Both for the Best Return
                </h2>
                <p className="mb-4">
                  The strongest brands don&apos;t pick one — they layer them. A common winning
                  formula: use an influencer post to generate buzz and a spike of awareness, then
                  take the authentic UGC you&apos;ve already produced and run it as paid ads to
                  convert all that attention into sales. The influencer creates the top-of-funnel
                  signal; the UGC does the heavy lifting on conversion, and because you own it, the
                  asset keeps compounding while the influencer post fades.
                </p>
                <p>
                  Want help figuring out which lever makes sense for your campaign? Take a look at
                  my{' '}
                  <Link
                    to="/#services"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    services
                  </Link>{' '}
                  or{' '}
                  <Link
                    to="/#contact"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    get in touch
                  </Link>{' '}
                  and I&apos;ll help you map out a plan that fits your budget.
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
                    q: 'Is UGC cheaper than influencer marketing?',
                    a: 'Usually, yes — often significantly. Influencers price based on audience size and engagement, while UGC creators charge per deliverable. For the same budget, you can typically produce multiple fully-owned UGC videos instead of a single influencer post.',
                  },
                  {
                    q: 'Do I own the content a UGC creator makes?',
                    a: 'Yes, when you negotiate usage rights up front. Unlike influencer posts, which are often tied to a limited window on the creator\u2019s channel, UGC footage is delivered to you to run as ads, post on your pages, and reuse — as long as the agreed rights are included in the brief.',
                  },
                  {
                    q: 'Which gives a better return: UGC or influencers?',
                    a: 'It depends on your goal. For conversion, ownership, and scalable ad creative, UGC tends to win. For fast awareness and borrowed credibility with a specific audience, influencers shine. Most brands get the best overall return by combining both.',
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