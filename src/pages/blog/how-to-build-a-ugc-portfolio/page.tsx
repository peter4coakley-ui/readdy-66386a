import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const FAQS = [
  {
    q: 'Do I need paid work to build a UGC portfolio?',
    a: 'Not at all. Brands care about the quality and style of your content, not who paid for it. Spec content — videos you create for brands you admire without a client — is completely standard and often what lands your first deal. Every creator I know started with samples, not invoices.',
  },
  {
    q: 'How many pieces should a UGC portfolio have?',
    a: 'Three to five strong, niche-focused pieces is the sweet spot to start. One polished video beats five rushed ones. As you take on real projects, swap older samples out so your portfolio always shows your best and most current work.',
  },
  {
    q: 'Can I use spec content in my UGC portfolio?',
    a: 'Yes — that\u2019s exactly what spec content is for. Just never imply a brand paid you or worked with you. Label them as concept or sample work, keep branding accurate, and present them as examples of your style. Honesty protects your reputation and still shows brands what you can do.',
  },
  {
    q: 'Where should I host my UGC portfolio?',
    a: 'A simple one-page website or a clean social profile both work. What matters is that it\u2019s easy to scroll, mobile-friendly, and loads fast — brands often view it on their phone between meetings. As your work grows, a dedicated site like this one gives you the most control.',
  },
];

export default function HowToBuildAUgcPortfolio() {
  useSeo({
    title: 'How to Build a UGC Portfolio From Scratch (No Experience)',
    description:
      'No paid work yet? Learn how to build a UGC portfolio from scratch with spec content, beginner-friendly niches, and tips to land your first brand deal.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How to Build a UGC Portfolio From Scratch (No Experience Needed)',
      description:
        'No paid work yet? Learn how to build a UGC portfolio from scratch with spec content, beginner-friendly niches, and tips to land your first brand deal.',
      datePublished: '2026-10-06',
      dateModified: '2026-10-06',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      url: 'https://clairegracemedia.com/blog/how-to-build-a-ugc-portfolio',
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
              <span className="section-label">Blog &middot; Getting Started</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                How to Build a UGC Portfolio From Scratch (No Experience Needed)
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>October 6, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                When I made my first videos, I had zero paid work and no idea what brands wanted to
                see. What changed everything was realizing that a UGC portfolio isn&apos;t a resume of
                jobs — it&apos;s a showcase of what you can create. Here&apos;s how to build one from
                scratch, even with no clients and no experience.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What a UGC Portfolio Is and Why You Need One
                </h2>
                <p className="mb-4">
                  A UGC portfolio is a small, curated collection of short-form videos that shows
                  brands how you shoot, edit, and tell a product story. It&apos;s not your personal
                  feed and it&apos;s not a highlight reel of your life — it&apos;s proof you can make
                  ad-ready content.
                </p>
                <p>
                  Brands hire creators the same way they buy anything: they look for evidence. When a
                  marketing manager opens your link, they want to picture your clips running on their
                  channel within seconds. Without a portfolio, even a great pitch asks them to imagine
                  too much — and most won&apos;t. A tight portfolio turns &quot;maybe&quot; into
                  &quot;let&apos;s talk.&quot;
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Create Spec Content With No Paid Work Yet
                </h2>
                <p className="mb-4">
                  Spec content is unpaid video you create for brands you&apos;d love to work with.
                  It&apos;s the fastest way to build a portfolio because you control the brief, the
                  timeline, and the concept. Here&apos;s how to do it well:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'Pick 3 to 5 brands you actually use and genuinely like — authentic enthusiasm reads better on camera than any script.',
                    'Choose realistic formats: a product demo, an unboxing, a get-ready-with-me, or a quick tutorial.',
                    'Shoot vertical (9:16) since that\u2019s what TikTok and Reels need — see the formats I make in my portfolio.',
                    'Write a simple hook, show the product in use, and end with a natural call to action.',
                    'Edit for clarity, not perfection — clean cuts, legible captions, and decent audio beat flashy effects.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-check-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  Label these clearly as concept or sample work. Never imply a brand paid you — honesty
                  is what keeps your reputation intact, and brands still see exactly what you can do.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Pick a Niche
                </h2>
                <p className="mb-4">
                  &quot;I make content about everything&quot; is the hardest niche to sell. Brands want
                  a creator who speaks to their specific world. Pick one or two areas where your life
                  already overlaps with products — lifestyle and wellness is a perfect example, since
                  it covers morning routines, skincare, clean eating, and fitness.
                </p>
                <p>
                  Your niche shapes the brands you pitch, the samples you create, and the language on
                  your portfolio page. When I focused on{' '}
                  <Link
                    to="/beauty-skincare-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    beauty &amp; skincare UGC
                  </Link>{' '}
                  within the broader lifestyle and wellness space, brands could instantly tell I was
                  their creator rather than a generalist.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What to Include in Each Portfolio Piece
                </h2>
                <p className="mb-4">
                  Every sample should do a small amount of heavy lifting. Make sure each piece shows:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'A scroll-stopping hook in the first two seconds — the single skill brands notice most.',
                    'The product clearly featured and used in a real-life context, not just held up to camera.',
                    'Clean, readable captions and clear audio — captions matter because most people watch on mute.',
                    'Your niche, your style, and your personality — the thing that makes the video unmistakably yours.',
                    'A clear ending — a soft call to action or a natural close that feels intentional.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-check-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Present Your Portfolio
                </h2>
                <p className="mb-4">
                  Keep it simple and fast. A clean one-page website or a well-organized social profile
                  both work — the goal is that a brand can see your best work in under a minute.
                </p>
                <p className="mb-4">
                  Structure it like this: a short intro line naming your niche, then a grid of videos
                  (verticals play best), a short list of the services you offer, and an obvious way to
                  contact you. Make sure it loads quickly and looks good on a phone, since that&apos;s
                  where most brands will open it.
                </p>
                <p>
                  For a real-world example, you can browse{' '}
                  <Link
                    to="/#portfolio"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    my portfolio
                  </Link>{' '}
                  to see how the pieces are laid out and grouped by niche.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Use Your Portfolio to Pitch Brands
                </h2>
                <p className="mb-4">
                  Your portfolio is the engine of your outreach, not a page you quietly wait for
                  people to find. Every pitch you send should link straight to it — a short message
                  plus one strong sample is the whole play.
                </p>
                <p>
                  Match your samples to the brand you&apos;re pitching, reference their actual product,
                  and offer two or three concrete video concepts. If you want the full walkthrough,
                  my guide on{' '}
                  <Link
                    to="/blog/how-to-pitch-brands-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    how to pitch brands as a UGC creator
                  </Link>{' '}
                  includes a copy-paste template, and my{' '}
                  <Link
                    to="/#services"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    UGC services
                  </Link>{' '}
                  show what a working creator offers once a brand says yes.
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
                Ready to put a real creator to work on your brand?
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