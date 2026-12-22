import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

export default function HowMuchToChargeForUgc() {
  useSeo({
    title: 'How Much Should You Charge for UGC? A Pricing Guide',
    description:
      'New to UGC and unsure what to charge? Learn how pricing works, what factors matter, and realistic starter rates for TikTok and Reels.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: "How Much Should You Charge for UGC Content? A Beginner's Pricing Guide",
      description:
        'New to UGC and unsure what to charge? Learn how pricing works, what factors matter, and realistic starter rates for TikTok and Reels.',
      datePublished: '2026-09-22',
      dateModified: '2026-09-22',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      url: 'https://clairegracemedia.com/blog/how-much-to-charge-for-ugc',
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
              <span className="section-label">Blog &middot; Creator Pricing</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                How Much Should You Charge for UGC Content? A Beginner&apos;s Pricing Guide
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>September 22, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                Learning how much to charge for UGC is the part that trips up almost every new
                creator. You&apos;ve made your sample videos, you&apos;ve found a brand that loves
                your style, and then the email lands: &quot;What are your rates?&quot; Suddenly your
                confidence disappears. I remember staring at that exact message when I started out
                in lifestyle and wellness UGC, worried I&apos;d say a number that was either way too
                low or laughably high. Here&apos;s the honest breakdown I wish someone had handed me
                — creator to creator.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How UGC Pricing Actually Works
                </h2>
                <p className="mb-4">
                  First, the relief: there is no single &quot;standard&quot; rate for UGC. Anyone
                  who tells you there&apos;s one magic number is oversimplifying. Pricing in this
                  industry is flexible and negotiated, which means the right rate for you depends on
                  the specific job in front of you.
                </p>
                <p>
                  Most creators charge in one of two ways. The first is a{' '}
                  <strong>per-video rate</strong> — a fixed price for each finished piece of content
                  you deliver. The second is a <strong>bundle rate</strong>, where a brand buys
                  several videos at once, usually at a slight discount per video. Bundles are a great
                  way to increase your total project value without raising your single-video price,
                  and brands love them because they get more content for their campaign. As you get
                  comfortable, most of your work will start looking like bundles rather than
                  one-offs.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  The Factors That Move Your Price
                </h2>
                <p className="mb-4">
                  Two creators can quote wildly different numbers for the same brief, and both can
                  be right. That&apos;s because pricing is built from a handful of moving parts.
                  Understanding these is what turns guessing into negotiating:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'Video length and concept — a quick 15-second product clip takes less work than a multi-scene 60-second testimonial with scripting and voiceover.',
                    'Usage rights and exclusivity — organic posting costs less; content licensed for paid ads, whitelisting, or exclusivity adds a meaningful premium.',
                    'Turnaround time — a rushed 48-hour deadline is worth more than a relaxed two-week window.',
                    'Number of deliverables — five videos are worth more than one, even at a bundle discount.',
                    'Niche and portfolio — a creator with a proven track record in a brand\u2019s exact category can command more than a generalist.',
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
                  Realistic Starting Rates for New Creators
                </h2>
                <p className="mb-4">
                  If you&apos;re brand new with a small portfolio, staying in a realistic range is
                  smart — it builds trust, gets you paid experience, and gives you testimonials to
                  raise your rates later. For a single organic social video on TikTok or Instagram
                  Reels, a common starting range sits roughly between{' '}
                  <strong>$100 and $250</strong>. If the brand wants paid-ad usage rights, expect to
                  charge more — often a percentage of your base rate on top of the video fee.
                </p>
                <p>
                  Once you&apos;ve delivered a few projects and have results to point to, your rates
                  should climb. A creator with a strong, niche portfolio and consistent delivery can
                  reasonably charge <strong>$250 to $500+</strong> per video, and bundles push total
                  project values into the thousands. Your job after every project is simple: keep
                  collecting proof and keep nudging your rate with each new client. Want to see the
                  kind of work brands at this level buy? My{' '}
                  <Link
                    to="/#portfolio"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    portfolio
                  </Link>{' '}
                  has real examples across wellness, beauty, food, and fitness.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Present Your Rate Confidently
                </h2>
                <p className="mb-4">
                  Underselling usually isn&apos;t a pricing problem — it&apos;s a confidence and
                  presentation problem. When a brand asks your rate, give a clear number with no
                  apologetic hedging. &quot;My rate for a single organic video is $X, and that
                  includes a hook, one revision round, and full-resolution files.&quot; Specific and
                  matter-of-fact beats vague and nervous every single time.
                </p>
                <p>
                  Anchor with a package: offer a two- or three-video bundle alongside your
                  single-video price. It shows you understand campaigns, not just clips, and it makes
                  your higher-end option feel like better value. If a brand&apos;s budget is lower
                  than your rate, don&apos;t immediately cut your price — instead reduce the scope.
                  Fewer videos, no paid usage rights, or a longer turnaround can all keep your rate
                  intact. That approach is exactly how I structure the packages outlined on my{' '}
                  <Link
                    to="/#services"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    services
                  </Link>{' '}
                  page.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  A Quick Note on Pitching and Getting Started
                </h2>
                <p>
                  None of this matters if no one knows what you charge. Put your rates — or at least
                  your starting rates — somewhere accessible, like a simple media kit, so brands
                  don&apos;t have to ask. Then pitch consistently, deliver on time, and treat every
                  project as a stepping stone to your next rate increase. If you&apos;re still in the
                  early stages, my guide on{' '}
                  <Link
                    to="/blog/how-to-become-a-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    how to become a UGC creator
                  </Link>{' '}
                  walks through building your portfolio before you ever quote a number — and if
                  you&apos;re a brand trying to budget, my post on{' '}
                  <Link
                    to="/blog/ugc-content-cost-guide-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    UGC content costs
                  </Link>{' '}
                  covers the other side of the table.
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
                    q: 'Should beginners work for free product instead of pay?',
                    a: 'A gifting-only collaboration can be a reasonable way to get your very first portfolio pieces and testimonials — but treat it as a short-term stepping stone, not your business model. After one or two gifted projects, start charging. Product alone rarely pays the bills, and brands who value your work are used to paying for content.',
                  },
                  {
                    q: 'What usage rights should I charge extra for?',
                    a: 'Organic social posting is typically the base rate. Charge more when a brand wants paid advertising rights, whitelisting (running ads from your handle), or exclusivity that stops you promoting competitors. Paid usage is the single biggest lever on your price — always clarify it before you quote a final number.',
                  },
                  {
                    q: 'How much should I charge for my first paid UGC video?',
                    a: 'For a brand-new creator delivering a single organic video for TikTok or Instagram Reels, roughly $100 to $250 is a realistic starting point. Keep it simple, deliver well, collect a testimonial, then raise your rate on the next project.',
                  },
                  {
                    q: 'How do I raise my rates as I gain experience?',
                    a: 'Increase your rate gradually with each new client rather than suddenly doubling it with an existing one. Every strong result, testimonial, and repeat client is evidence that justifies a higher quote. Most creators raise their rate every few projects as their portfolio grows.',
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

            <div className="mt-16 text-center">
              <p className="text-foreground-600 mb-4">
                Ready to work with a creator who knows her worth?
              </p>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-500 text-background-50 font-medium hover:bg-primary-600 transition-colors duration-200"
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