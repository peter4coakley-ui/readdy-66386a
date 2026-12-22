import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const contentTypes = [
  {
    icon: 'ri-shirt-line',
    title: 'Everyday Style Videos',
    description:
      'Short-form styling content that shows how a piece fits into a real wardrobe and a real day \u2014 the kind of styling viewers can actually copy, not a runway production.',
  },
  {
    icon: 'ri-user-smile-line',
    title: 'GRWM & Routine Content',
    description:
      'Get-ready-with-me videos that feature your product through the natural steps of getting dressed and ready, keeping the tone casual and native to TikTok and Reels.',
  },
  {
    icon: 'ri-gift-line',
    title: 'Product Demos & Unboxings',
    description:
      'First-impression unboxings and honest product demonstrations that show fit, fabric and details up close, so shoppers know what they are getting before they buy.',
  },
  {
    icon: 'ri-mic-line',
    title: 'Voiceovers & Lifestyle',
    description:
      'Narrated day-in-the-life and lifestyle videos that place your brand inside everyday moments, with voiceover so the story still lands when the sound is off.',
  },
  {
    icon: 'ri-smartphone-line',
    title: 'Vertical, Platform-Native',
    description:
      'Every video is shot vertical in 9:16 with platform-native hooks, pacing and captions for TikTok and Instagram Reels.',
  },
];

const audiences = [
  'Everyday apparel & basics',
  'Accessories',
  'Footwear',
  'Loungewear',
  'Lifestyle products',
];

const reasons = [
  {
    icon: 'ri-magic-line',
    title: 'Authentic, Platform-Native Content',
    description:
      'No stiff scripts or commercial vibes. Every video feels like it belongs in the feed, which is why fashion audiences trust it and brands see it perform.',
  },
  {
    icon: 'ri-user-line',
    title: 'No Agency, No Middleman',
    description:
      'You work directly with the creator. Nothing gets lost in translation, feedback is fast, and you get one consistent voice across every deliverable.',
  },
  {
    icon: 'ri-shirt-line',
    title: 'Fashion Is a Core Niche',
    description:
      'Fashion and style sit alongside beauty, wellness and lifestyle in the content I create every day, so the hooks and formats that make apparel land are already familiar.',
  },
  {
    icon: 'ri-scissors-cut-line',
    title: 'Shot and Edited by Me',
    description:
      'Filming, editing, captions and voiceover all happen in one place, on one timeline, with one point of contact.',
  },
];

const faqs = [
  {
    q: 'What does a fashion UGC creator do?',
    a: 'A fashion UGC creator produces authentic short-form video of a fashion or lifestyle product in real use, for a brand to publish organically or run as paid ad creative. The focus is on content that feels native to TikTok and Instagram, rather than a polished commercial.',
  },
  {
    q: 'What fashion content do you create?',
    a: 'Everyday-style videos, get-ready-with-me content, unboxings, product demonstrations and narrated lifestyle clips \u2014 all shot vertical for TikTok and Instagram Reels and edited by me.',
  },
  {
    q: 'Can my brand use the videos as paid ads?',
    a: 'Yes. Paid-ad usage rights and whitelisting are available. Let me know your plans up front so usage rights can be included in the quote.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'A short brief covering the product, the audience, the formats you want and how you plan to use the content. From there I confirm the concept and timeline and send a clear, itemized quote before any work starts.',
  },
  {
    q: 'How much does fashion UGC cost?',
    a: 'Rates depend on the number of videos, the formats, turnaround time and usage rights. A single organic video is the most affordable starting point, while bundles and paid-ad rights add cost. You always receive an itemized quote before work begins.',
  },
  {
    q: 'How do I get started?',
    a: 'Share a note about your brand, product and goals through the Work With Me page or email clairegrace.ugc@gmail.com. I typically reply within 24\u201348 hours.',
  },
];

export default function FashionLifestyleUgcCreator() {
  const sectionRef = useRef<HTMLElement>(null);

  useSeo({
    title: 'Fashion & Lifestyle UGC Creator in Maryland | Claire Coakley',
    description:
      'Hire Claire Coakley, a fashion and lifestyle UGC creator in Maryland. Everyday-style, GRWM and product videos for brands on TikTok and Instagram Reels.',
    canonicalUrl: 'https://clairegracemedia.com/fashion-lifestyle-ugc-creator',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Fashion & Lifestyle UGC Creator in Maryland',
        description:
          'Hire Claire Coakley, a fashion and lifestyle UGC creator in Maryland. Everyday-style, GRWM and product videos for brands on TikTok and Instagram Reels.',
        url: 'https://clairegracemedia.com/fashion-lifestyle-ugc-creator',
        inLanguage: 'en-US',
        isPartOf: {
          '@type': 'WebSite',
          name: 'Claire Coakley \u2014 Content Creator',
          url: 'https://clairegracemedia.com',
        },
        about: {
          '@type': 'Person',
          name: 'Claire Coakley',
          jobTitle: 'Fashion & Lifestyle UGC Creator',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Maryland',
          },
        },
      },
      {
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
    ],
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-up');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main ref={sectionRef} className="pt-28 pb-20 md:pt-32 md:pb-24">
        {/* Hero */}
        <section className="container">
          <div className="max-w-3xl mx-auto text-center fade-up">
            <span className="section-label mx-auto justify-center">Fashion &amp; Lifestyle UGC</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mt-2 mb-5 text-foreground-950">
              Fashion &amp; Lifestyle UGC Creator
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-foreground-600 max-w-2xl mx-auto mb-8">
              Claire Coakley is a fashion and lifestyle UGC creator based in Maryland. She creates
              vertical short-form video for fashion, accessory and everyday-lifestyle brands —
              everyday-style videos, get-ready-with-me content, unboxings, product demonstrations
              and narrated lifestyle clips — for TikTok and Instagram Reels. She works directly
              with brands with no agency or middleman in between, shoots and edits every
              deliverable herself, and typically replies to brand enquiries within 24&ndash;48
              hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/#contact" className="btn-primary">
                Work With Me
              </Link>
              <Link to="/#portfolio" className="btn-outline">
                View My Work
              </Link>
            </div>
          </div>

          <div className="fade-up mt-14 max-w-5xl mx-auto">
            <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden border border-background-200/60">
              <img
                src="https://readdy.ai/api/search-image?query=Warm%20neutral%20fashion%20flat%20lay%20on%20soft%20beige%20linen%2C%20folded%20knitwear%20in%20cream%20and%20taupe%2C%20delicate%20gold%20jewelry%20and%20small%20leather%20accessory%2C%20classic%20sneaker%20and%20neutral%20tote%20bag%2C%20gentle%20natural%20window%20light%20with%20soft%20shadows%2C%20minimal%20editorial%20styling%20photography%2C%20airy%20composition%20with%20generous%20negative%20space%2C%20refined%20everyday%20wardrobe%20aesthetic&width=1600&height=900&seq=fashion-lifestyle-ugc-hero&orientation=landscape"
                alt="Everyday fashion pieces, accessories and a neutral tote styled on warm linen"
                title="Fashion and lifestyle UGC creator in Maryland"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Content I Create */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-14">
            <span className="section-label mx-auto justify-center">Content I Create</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Fashion &amp; Lifestyle Content I Create
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              Every format is built vertical for TikTok and Instagram Reels — warm, relatable and
              native to the feed rather than a polished commercial.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {contentTypes.map((item) => (
              <div key={item.title} className="service-card fade-up">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary-100 text-primary-600 text-2xl mb-5">
                  <i className={item.icon} />
                </div>
                <h3 className="font-display text-xl font-bold mb-2 text-foreground-950">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Who this page is for */}
        <section className="container mt-24 md:mt-32">
          <div className="max-w-4xl mx-auto">
            <div className="fade-up rounded-2xl p-8 md:p-12 border border-background-200/70 bg-background-100/40">
              <div className="text-center mb-8">
                <span className="section-label mx-auto justify-center">Who It&apos;s For</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-4 text-foreground-950">
                  Who This Page Is For
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-foreground-600 max-w-2xl mx-auto">
                  Fashion is one of the content niches I work in, alongside wellness, beauty, clean
                  food, fitness and lifestyle. This page is for brands in everyday apparel and
                  basics, accessories, footwear, loungewear and lifestyle products that fit
                  naturally into getting dressed and a daily routine. If your product is meant to
                  be worn, carried or lived with, this is the content it needs.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2.5">
                {audiences.map((item) => (
                  <span key={item} className="niche-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Platforms */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-12">
            <span className="section-label mx-auto justify-center">Platforms</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Where My Fashion Content Lives
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              Every video is built vertical and native to the two platforms where fashion audiences
              scroll most.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="fade-up rounded-2xl p-7 border border-background-200/70 bg-background-100/40">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-primary-100 text-primary-600 text-xl mb-4">
                <i className="ri-tiktok-line" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2 text-foreground-950">TikTok</h3>
              <p className="text-sm leading-relaxed text-foreground-600">
                Hook-first, fast-paced vertical content built for the For You Page. Short-form video
                is the format I have spent the most time creating in, and it is where my instinct
                for native hooks and pacing comes from.
              </p>
            </div>
            <div className="fade-up rounded-2xl p-7 border border-background-200/70 bg-background-100/40">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-primary-100 text-primary-600 text-xl mb-4">
                <i className="ri-instagram-line" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2 text-foreground-950">
                Instagram Reels
              </h3>
              <p className="text-sm leading-relaxed text-foreground-600">
                Vertical 9:16 fashion and lifestyle reels with warm, believable storytelling, pacing
                and captions tuned to Reels.
              </p>
            </div>
          </div>
        </section>

        {/* Featured work */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-12">
            <span className="section-label mx-auto justify-center">Featured Work</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Fashion &amp; Lifestyle Work
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              A look at the kind of style-led short-form content I create for fashion and everyday
              lifestyle brands.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="fade-up rounded-2xl p-8 md:p-10 border border-background-200/70 bg-background-100/40 flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 bg-primary-100 text-primary-600 text-2xl">
                <i className="ri-shirt-line" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider mb-2 text-primary-600">
                  Fashion &amp; Lifestyle
                </p>
                <h3 className="font-display text-2xl font-bold mb-2 text-foreground-950">
                  Style Demo
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-foreground-600">
                  Short-form fashion content showcasing everyday style. Every video is shot, edited
                  and delivered by me.
                </p>
              </div>
              <Link to="/#portfolio" className="btn-outline shrink-0">
                View Full Portfolio
              </Link>
            </div>
          </div>
        </section>

        {/* Why fashion brands */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-14">
            <span className="section-label mx-auto justify-center">Why Me</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Why Fashion Brands Work With Me
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((reason) => (
              <div key={reason.title} className="service-card fade-up">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary-100 text-primary-600 text-2xl mb-5">
                  <i className={reason.icon} />
                </div>
                <h3 className="font-display text-lg font-bold mb-2 text-foreground-950">
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-links */}
        <section className="container mt-16">
          <div className="fade-up max-w-3xl mx-auto text-center">
            <p className="text-sm md:text-base text-foreground-600">
              Also looking for beauty or wellness content?{' '}
              <Link
                to="/beauty-skincare-ugc-creator"
                className="font-semibold text-primary-600 underline underline-offset-2 decoration-primary-300 hover:text-primary-700"
              >
                See my Beauty &amp; Skincare UGC page
              </Link>{' '}
              or{' '}
              <Link
                to="/wellness-ugc-creator"
                className="font-semibold text-primary-600 underline underline-offset-2 decoration-primary-300 hover:text-primary-700"
              >
                my Wellness UGC page
              </Link>
              .
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="container mt-24 md:mt-32">
          <div className="max-w-3xl mx-auto">
            <div className="fade-up text-center mb-12">
              <span className="section-label mx-auto justify-center">FAQ</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
                Hiring a Fashion UGC Creator
              </h2>
              <p className="text-base max-w-xl mx-auto text-foreground-600">
                Common questions fashion, accessory and lifestyle brands ask before getting started.
              </p>
            </div>

            <div className="space-y-5">
              {faqs.map((item) => (
                <section
                  key={item.q}
                  className="fade-up rounded-2xl p-6 md:p-7 border border-background-200/70 bg-background-50"
                >
                  <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-foreground-950">
                    {item.q}
                  </h3>
                  <p className="text-sm md:text-base leading-relaxed text-foreground-600">
                    {item.a}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container mt-20 md:mt-28">
          <div className="fade-up max-w-3xl mx-auto rounded-2xl p-8 md:p-12 text-center border border-primary-200/60 bg-primary-50/40">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3 text-foreground-950">
              Let&apos;s make fashion content that feels native to the feed
            </h2>
            <p className="text-sm md:text-base text-foreground-600 max-w-lg mx-auto mb-7">
              Tell me about your product and the formats you need, and I&apos;ll come back with a
              concept and a clear quote.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/#contact" className="btn-primary">
                Work With Me
              </Link>
              <a href="mailto:clairegrace.ugc@gmail.com" className="btn-outline">
                Email Me
              </a>
            </div>
          </div>
        </section>

        {/* Related reading */}
        <section className="container mt-20">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-5 text-foreground-950">
              Related reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to="/beauty-skincare-ugc-creator"
                className="block rounded-xl p-5 border border-background-200/70 bg-background-50 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
              >
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                  Beauty UGC
                </span>
                <h3 className="font-display text-lg font-bold mt-3 mb-1 text-foreground-950">
                  Beauty &amp; Skincare UGC
                </h3>
                <p className="text-sm text-foreground-600">
                  Product demos, GRWM routines and tutorials for beauty brands.
                </p>
              </Link>
              <Link
                to="/wellness-ugc-creator"
                className="block rounded-xl p-5 border border-background-200/70 bg-background-50 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
              >
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                  Wellness UGC
                </span>
                <h3 className="font-display text-lg font-bold mt-3 mb-1 text-foreground-950">
                  Wellness UGC
                </h3>
                <p className="text-sm text-foreground-600">
                  Wellness routines, clean-ingredient food and active-lifestyle content.
                </p>
              </Link>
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
                  From brief to delivery — what a great collaboration looks like.
                </p>
              </Link>
              <Link
                to="/blog/how-to-brief-ugc-creator-2026"
                className="block rounded-xl p-5 border border-background-200/70 bg-background-50 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
              >
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                  Briefing Guide
                </span>
                <h3 className="font-display text-lg font-bold mt-3 mb-1 text-foreground-950">
                  How to Brief a UGC Creator
                </h3>
                <p className="text-sm text-foreground-600">
                  What to include, what to leave open, and how to get it right.
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}