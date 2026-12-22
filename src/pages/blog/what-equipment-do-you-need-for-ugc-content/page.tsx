import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const FAQS = [
  {
    q: 'What is the absolute minimum equipment I need to start UGC?',
    a: 'A phone with a decent camera, a stable surface or tripod, and natural light. That is genuinely enough to shoot brand-ready content. Everything else — ring lights, microphones, editing subscriptions — is an upgrade you can add once you start earning.',
  },
  {
    q: 'Do I need an expensive camera to make UGC content?',
    a: 'No. Most UGC lives on TikTok and Instagram Reels, where phone footage actually feels more native and authentic than cinema-camera footage. Brands are paying for your style and storytelling, not your sensor size.',
  },
  {
    q: 'Is a ring light worth it for beginners?',
    a: 'A budget ring light is a nice upgrade, but natural light from a window will beat it almost every time. Buy a ring light once you are shooting indoors often or filming at night — not before you have landed your first few deals.',
  },
  {
    q: 'How much should I spend on my first UGC setup?',
    a: 'You can build a solid starter kit for under $100 if you already own a phone: a tripod, a clip-on lapel mic, and a free editing app. Spend on what fixes a real problem (shaky footage, bad audio) and skip the rest until you need it.',
  },
];

export default function WhatEquipmentDoYouNeedForUgcContent() {
  useSeo({
    title: 'What Equipment Do You Need to Start UGC Content?',
    description:
      'The gear you actually need to start creating UGC content in 2026, from phone and tripod to lighting and audio, without overspending.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'What Equipment Do You Need to Start UGC Content?',
      description:
        'The gear you actually need to start creating UGC content in 2026, from phone and tripod to lighting and audio, without overspending.',
      datePublished: '2026-10-13',
      dateModified: '2026-10-13',
      author: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      url: 'https://clairegracemedia.com/blog/what-equipment-do-you-need-for-ugc-content',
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
              <span className="section-label">Blog &middot; Creator Gear</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                What Equipment Do You Need to Start UGC Content?
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Grace Media</span>
                <span className="text-foreground-300">&middot;</span>
                <span>October 13, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                The most common question I get from new creators is some version of &quot;what do I
                actually need to buy?&quot; And the honest answer surprises people: not much. You do
                not need a studio, a cinema camera, or a mountain of gear to start creating UGC. You
                need a phone, a way to hold it steady, decent light, and clear audio — that&apos;s the
                whole foundation. Here&apos;s exactly what matters, what you can skip, and how to
                build a starter kit without overspending.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  The Essential Gear to Start Creating UGC
                </h2>
                <p className="mb-4">
                  Everything you genuinely need falls into five categories. If you have all five, you
                  are ready to shoot brand-ready content today.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 mt-6 text-foreground-950">
                  A Phone Camera
                </h3>
                <p className="mb-4">
                  If you own a smartphone made in the last few years, you already have your main
                  camera. UGC lives on TikTok and Instagram Reels, and phone footage actually feels
                  more native and authentic there than slick cinema footage. Shoot vertical (9:16),
                  tap to focus on the product, and lock your exposure so the frame does not flicker.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 mt-6 text-foreground-950">
                  A Stable Tripod or Phone Stand
                </h3>
                <p className="mb-4">
                  This is the single best cheap upgrade you can make. Shaky, handheld footage screams
                  &quot;amateur,&quot; while a steady frame instantly looks more professional. A
                  simple phone tripod with a flexible mount — one that can grip a shelf, hang off a
                  counter, or stand on a desk — covers almost every shot you&apos;ll need, from
                  unboxings to get-ready-with-me routines.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 mt-6 text-foreground-950">
                  Natural Light (and a Budget Ring Light)
                </h3>
                <p className="mb-4">
                  Good light is worth more than any lens. Before you buy anything, shoot near a window
                  facing the light during the day — that soft, even glow is what every creator is
                  chasing. A budget ring light is a handy upgrade for evening shoots or windowless
                  rooms, but treat it as a backup to daylight, not a replacement for it.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 mt-6 text-foreground-950">
                  A Lapel or USB Microphone
                </h3>
                <p className="mb-4">
                  Bad audio kills otherwise great videos. Viewers forgive soft picture far more
                  easily than echoey, muffled sound. A clip-on lapel mic or an inexpensive USB mic
                  cleans up your voice and makes talking-head content feel instantly more polished.
                  If you only upgrade one thing after your phone, make it audio.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 mt-6 text-foreground-950">
                  Editing Apps
                </h3>
                <p>
                  You do not need professional editing software. Free and budget mobile apps can trim
                  clips, add captions, adjust color, and layer on music in minutes. Captions alone —
                  which auto-generate in most apps — dramatically improve retention because most
                  people watch on mute. Clean cuts and readable captions matter far more than flashy
                  effects.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What You Can Skip Until You Land Your First Brand Deals
                </h2>
                <p className="mb-4">
                  This is where new creators waste the most money. None of the following will get you
                  hired, and all of them can wait until you are actually earning:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'A DSLR or mirrorless camera — phone footage is more native to TikTok and Reels anyway.',
                    'Professional studio lighting kits — natural light beats them for most UGC styles.',
                    'Paid editing software — free apps handle everything UGC requires.',
                    'Rigged camera cages, gimbals, and fancy stabilizers — a tripod solves the real problem.',
                    'A dedicated studio or backdrop — a clean corner with good light works fine.',
                    'Drones, teleprompters, and gear you saw one big creator use once.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-close-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  The rule is simple: buy gear to fix a specific problem you are actually having, not
                  to feel more like a &quot;real creator.&quot; Your audience and your clients can
                  almost never tell the difference — but your bank account sure can.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  A Simple Starter Kit on a Budget
                </h2>
                <p className="mb-4">
                  If you are starting from scratch with a phone in your pocket, here is the whole
                  shopping list:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'Your existing phone — free, and already good enough.',
                    'A basic phone tripod with a flexible mount — the highest-value purchase you can make.',
                    'A clip-on lapel microphone — the upgrade viewers will notice most.',
                    'A budget ring light — helpful for evenings and indoor shoots.',
                    'A free editing app — captions, cuts, and color in minutes.',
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
                  That is a complete, workable setup for well under $100 if you already own a phone —
                  and it will produce content brands are happy to pay for. Spend your energy on hooks,
                  storytelling, and consistency instead. If you want to see the range this kind of
                  setup can produce, take a look at the{' '}
                  <Link
                    to="/beauty-skincare-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    beauty &amp; skincare content
                  </Link>{' '}
                  and the{' '}
                  <Link
                    to="/wellness-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    wellness content
                  </Link>{' '}
                  I create — all shot on a phone with a lean setup.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  The Bottom Line
                </h2>
                <p>
                  Gear is the least important part of UGC. Brands are paying for your personality,
                  your hooks, and your ability to make a product feel real — not for the camera you
                  used. Start with what you already have, upgrade only when something is actually
                  holding you back, and put your time into the content itself. If you have more
                  questions about getting started, my{' '}
                  <Link
                    to="/faq"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    FAQ page
                  </Link>{' '}
                  covers the things creators and brands ask most. And if you are a brand looking for
                  someone who already has all this figured out, take a look at my{' '}
                  <Link
                    to="/#services"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    UGC services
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