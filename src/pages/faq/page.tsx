import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const faqs = [
  {
    q: 'What is UGC, exactly?',
    a: "UGC — user-generated content — is authentic, creator-made video and photo content that feels like a real person recommending a product, not a polished ad. Unlike a traditional commercial, UGC is shot in a natural, everyday style and designed to blend into the feed. For brands, it builds trust because viewers see it as a genuine recommendation rather than a sales pitch.",
  },
  {
    q: 'What types of content do you create?',
    a: "I create short-form video across the lifestyle and wellness space. That includes product demos, unboxings, testimonials, GRWM (get ready with me) clips, and everyday routine videos. Each piece is tailored to your brand's voice and goals — whether you need a quick product spotlight or a story-driven testimonial that earns trust.",
  },
  {
    q: 'What niches do you specialize in?',
    a: 'I focus on lifestyle, wellness, beauty, food, fitness, and fashion. Because I create content in these spaces every day, I know the hooks, pacing, and visual style that resonate with those audiences — which means your content lands naturally instead of feeling forced.',
  },
  {
    q: 'Which platforms do you create content for?',
    a: "My content is built for TikTok, Instagram Reels, and YouTube Shorts — the short-form vertical platforms where UGC performs best. Every video is shot in 9:16 vertical format and optimized for the specific platform you're targeting, including native aspect ratio, caption-safe framing, and scroll-stopping hooks.",
  },
  {
    q: 'How is pricing and how are rates structured?',
    a: "Rates are structured around three main things: the number and type of deliverables, the platform, and — most significantly — usage rights. A single organic video is the most affordable entry point, while bundles, paid-ad usage rights, whitelisting, and exclusivity all add cost. I'll always give you a clear, itemized quote before we start so there are no surprises.",
  },
  {
    q: 'What factors affect the cost of UGC content?',
    a: 'Pricing is driven by deliverable count, video length and complexity, turnaround speed, and the scope of usage rights. Rush requests, additional revision rounds, and longer usage terms (such as six months of paid advertising) also move the price. The simplest way to budget is to tell me your goal and timeline, and I\'ll recommend the most cost-effective package for it.',
  },
  {
    q: 'What is your typical turnaround time?',
    a: 'Most projects are delivered within one to two weeks from brief to final files, depending on the number of videos and revision rounds. If you\'re on a tight deadline, rush delivery is available for an additional fee — just let me know your timeline up front and I\'ll accommodate where I can.',
  },
  {
    q: 'What deliverables will I receive?',
    a: 'You\'ll receive fully edited, ready-to-post video files in the correct vertical format, typically MP4. Depending on your package, this can also include caption text, a hook suggestion, and raw footage on request. Everything is delivered in a format you can drop straight into your ads manager or organic feed.',
  },
  {
    q: 'Do I own the content, and what about usage rights?',
    a: 'You receive a usage license, not full ownership of the content. Standard licenses cover organic posting on your own social channels. If you plan to run the content as a paid ad, whitelist it to my account, or use it for an extended period or exclusively, those rights are priced separately and agreed upon up front. This keeps everything clear and protects both of us.',
  },
  {
    q: 'What does the process look like from brief to final delivery?',
    a: "It's simple. You share your brand overview, product details, and goals. I develop a concept and send it for approval. Once you're happy with the direction, I shoot and edit, then send a draft for review. After any revisions, I deliver the final files. Most packages include one or two revision rounds, so batching your feedback keeps things moving fast.",
  },
  {
    q: 'Do you offer revisions?',
    a: 'Yes — most packages include one or two rounds of revisions so we can fine-tune the hook, pacing, or messaging until it feels right. Clear, consolidated feedback helps me turn revisions around quickly and keeps us on schedule.',
  },
  {
    q: 'Can you create content for paid ads and whitelisting?',
    a: 'Absolutely. Paid-ad usage rights and whitelisting are a big part of what I do, since UGC tends to outperform traditional ads on cost per click and conversion. If you plan to run the content as an ad, just let me know up front so I can price the usage rights correctly and optimize the video for ad performance from the start.',
  },
  {
    q: 'How do I get started working with you?',
    a: "Getting started is easy. Head to my services page to see what a partnership looks like, browse my portfolio to get a feel for my style, then reach out through my contact page with a quick note about your brand, product, and goals. I'll reply with next steps and a tailored quote.",
  },
  {
    q: 'How do I contact you?',
    a: 'The fastest way is through my contact page, where you can share your brand details and what you\'re looking for. You can also reach me directly by email at clairegrace.ugc@gmail.com, or connect with me on Instagram and TikTok — the links are in the site footer and navigation.',
  },
];

export default function Faq() {
  useSeo({
    title: 'UGC Creator FAQ | Claire Coakley',
    description:
      "Have questions about hiring a UGC creator? Browse Claire Coakley's FAQ for answers on UGC pricing, turnaround time, usage rights, platforms, and how to get started.",
    canonicalUrl: 'https://clairegracemedia.com/faq',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  });

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main className="pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <header className="mb-12 text-center">
              <span className="section-label mx-auto justify-center">FAQ</span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-2 text-foreground-950">
                UGC Creator FAQ
              </h1>
              <p className="text-base md:text-lg max-w-xl mx-auto mt-4 text-foreground-600">
                Everything brands ask before hiring a lifestyle &amp; wellness UGC creator — from
                pricing and turnaround to usage rights and how to get started.
              </p>
            </header>

            <div className="space-y-5">
              {faqs.map((item) => (
                <section
                  key={item.q}
                  className="rounded-2xl p-6 md:p-7 border border-background-200/70 bg-background-50"
                >
                  <h2 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                    {item.q}
                  </h2>
                  <p className="text-sm md:text-base leading-relaxed text-foreground-600">
                    {item.a}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-14 rounded-2xl p-8 md:p-10 border border-primary-200/60 bg-primary-50/40 text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3 text-foreground-950">
                Still have a question?
              </h2>
              <p className="text-sm md:text-base text-foreground-600 max-w-lg mx-auto mb-6">
                If your question isn&apos;t covered here, I&apos;d love to hear from you directly.
                Reach out and I&apos;ll get back to you with the details you need.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/#contact" className="btn-primary">
                  Contact Me
                </Link>
                <Link
                  to="/#portfolio"
                  className="btn-outline"
                >
                  View Portfolio
                </Link>
              </div>
            </div>

            <div className="mt-12">
              <h2 className="font-display text-xl md:text-2xl font-bold mb-5 text-foreground-950">
                Related reading
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  to="/blog/how-to-work-with-ugc-creator"
                  className="block rounded-xl p-5 border border-background-200/70 bg-background-50 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                    Brand Guide
                  </span>
                  <h3 className="font-display text-lg font-bold mt-3 mb-1 text-foreground-950">
                    How to Work with a UGC Creator
                  </h3>
                  <p className="text-sm text-foreground-600">
                    The full collaboration process, from choosing a creator to getting the most
                    value.
                  </p>
                </Link>
                <Link
                  to="/blog/ugc-content-cost-guide-2026"
                  className="block rounded-xl p-5 border border-background-200/70 bg-background-50 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                    Pricing Guide
                  </span>
                  <h3 className="font-display text-lg font-bold mt-3 mb-1 text-foreground-950">
                    How Much Does UGC Content Cost in 2026?
                  </h3>
                  <p className="text-sm text-foreground-600">
                    A brand&apos;s guide to creator pricing by deliverable and usage rights.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}