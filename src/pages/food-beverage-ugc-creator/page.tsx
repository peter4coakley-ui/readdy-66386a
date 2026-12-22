import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const contentTypes = [
  {
    icon: 'ri-gift-line',
    title: 'Unboxings & First Impressions',
    description:
      'Showing the packaging, the reveal and the first reaction honestly on camera.',
  },
  {
    icon: 'ri-restaurant-line',
    title: 'Taste Tests & Honest Reviews',
    description:
      'Describing flavor, texture and who the product suits, in a natural speaking-to-camera style.',
  },
  {
    icon: 'ri-shopping-basket-line',
    title: 'Product-in-Use Content',
    description:
      'The product used in a real everyday moment, such as a morning routine, snack break or fridge restock.',
  },
  {
    icon: 'ri-book-open-line',
    title: 'Recipe & How-To Integration',
    description:
      'Simple food prep content where your product plays a natural role rather than being forced into frame.',
  },
  {
    icon: 'ri-mic-line',
    title: 'Narrated Lifestyle Clips',
    description:
      'Voiceover-led content that places the product inside a relatable daily routine.',
  },
  {
    icon: 'ri-smartphone-line',
    title: 'TikTok & Instagram Reels Native',
    description:
      'Vertical, platform-native formats built for each platform\u2019s feed — hooks, pacing and captions included.',
  },
];

const featuredWork = [
  {
    name: 'Clean Simple Eats',
    work: 'Unboxing & Review',
    description:
      'Authentic unboxing and first-impression review of Clean Simple Eats products.',
    icon: 'ri-box-3-line',
  },
  {
    name: 'SkinnyPop Popcorn',
    work: 'Product Feature',
    description: 'Natural, relatable lifestyle integration for SkinnyPop Popcorn.',
    icon: 'ri-fire-line',
  },
];

const reasons = [
  {
    icon: 'ri-leaf-line',
    title: 'Food Is a Core Niche',
    description:
      'Clean-ingredient food is one of my core content niches, alongside wellness, beauty and fitness.',
  },
  {
    icon: 'ri-user-line',
    title: 'No Agency, No Middleman',
    description: 'I shoot and edit every video myself, so you work directly with the creator.',
  },
  {
    icon: 'ri-magic-line',
    title: 'Made for the Feed',
    description:
      'Content made to show the product clearly and feel native to the feed, not like a traditional ad.',
  },
  {
    icon: 'ri-map-pin-line',
    title: 'Based in Maryland',
    description: 'Based in Maryland, creating for brands anywhere in the US.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Brief',
    description: 'The brand shares the product, campaign goal and key talking points.',
  },
  {
    step: '02',
    title: 'Concept',
    description: 'I shape a short-form concept that fits TikTok or Reels.',
  },
  {
    step: '03',
    title: 'Shoot & Edit',
    description: 'Filmed vertically and edited by me, start to finish.',
  },
  {
    step: '04',
    title: 'Delivery',
    description:
      'The finished video files are delivered for the brand\u2019s channels or paid ads.',
  },
];

const faqs = [
  {
    q: 'What is a food and beverage UGC creator?',
    a: 'A food and beverage UGC creator makes authentic short-form video of a food or drink product in real use — unboxings, first-taste reviews, product-in-use clips and narrated lifestyle content — for a brand to publish organically or run as paid ads. The focus is content that feels native to TikTok and Instagram rather than a polished commercial.',
  },
  {
    q: 'What kinds of food and drink content do you create?',
    a: 'Unboxings and first impressions, taste tests and honest reviews, product-in-use clips inside a real everyday moment, recipe and how-to integration, and narrated lifestyle videos with voiceover. Everything is shot vertical for TikTok and Instagram Reels and edited by me.',
  },
  {
    q: 'Can food and beverage brands use your videos as paid ads?',
    a: 'Yes. Paid-ad usage rights and whitelisting are available. Let me know your plans up front so usage rights can be included in the quote.',
  },
  {
    q: 'Do you create content for both TikTok and Instagram Reels?',
    a: 'I create vertical, short-form content for both TikTok and Instagram Reels. Each video is shot in 9:16 with platform-native hooks, pacing and captions.',
  },
  {
    q: 'How do I start a food or beverage UGC project?',
    a: 'Email clairegrace.ugc@gmail.com with your product and campaign details. I typically reply to brand enquiries within 24–48 hours, and rates are quoted per project based on the deliverables.',
  },
];

export default function FoodBeverageUgcCreator() {
  const sectionRef = useRef<HTMLElement>(null);

  useSeo({
    title: 'Food & Beverage UGC Creator for TikTok and Reels | Claire Coakley',
    description:
      'Work with Maryland food and beverage UGC creator Claire Coakley for authentic unboxings, first-taste reviews, product-in-use clips and narrated lifestyle videos for TikTok and Instagram Reels.',
    canonicalUrl: 'https://clairegracemedia.com/food-beverage-ugc-creator',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Food & Beverage UGC Creator in Maryland',
        description:
          'Work with Maryland food and beverage UGC creator Claire Coakley for authentic unboxings, first-taste reviews, product-in-use clips and narrated lifestyle videos for TikTok and Instagram Reels.',
        url: 'https://clairegracemedia.com/food-beverage-ugc-creator',
        inLanguage: 'en-US',
        isPartOf: {
          '@type': 'WebSite',
          name: 'Claire Coakley \u2014 Content Creator',
          url: 'https://clairegracemedia.com',
        },
        about: {
          '@type': 'Person',
          name: 'Claire Coakley',
          jobTitle: 'Food & Beverage UGC Creator',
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
            <span className="section-label mx-auto justify-center">Food &amp; Beverage UGC</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mt-2 mb-5 text-foreground-950">
              Food &amp; Beverage UGC Creator in Maryland
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-foreground-600 max-w-2xl mx-auto mb-8">
              Claire Coakley is a Maryland-based food and beverage UGC creator who creates
              short-form TikTok and Instagram Reels content for food and drink brands — unboxings,
              first-impression taste tests, honest product reviews and product-in-use clips that
              fit naturally into everyday routines. Every deliverable is shot and edited by Claire
              herself, with no agency or middleman in between.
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
                src="https://readdy.ai/api/search-image?query=Warm%20neutral%20food%20and%20beverage%20flat%20lay%20on%20soft%20beige%20linen%20surface%2C%20oat%20milk%20carton%2C%20ceramic%20bowl%20of%20granola%20and%20fresh%20berries%2C%20iced%20coffee%20in%20clear%20glass%2C%20small%20jar%20of%20nut%20butter%20and%20honey%20dipper%2C%20gentle%20natural%20morning%20light%20with%20soft%20organic%20shadows%2C%20clean%20editorial%20food%20photography%2C%20airy%20minimal%20composition%20with%20generous%20negative%20space%2C%20warm%20inviting%20wellbeing%20mood&width=1600&height=900&seq=food-beverage-ugc-hero&orientation=landscape"
                alt="Everyday food and drink products — granola, berries, iced coffee and oat milk — styled on warm linen"
                title="Food and beverage UGC creator in Maryland"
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
              Food &amp; Beverage Content I Create
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              Every format is built vertical for TikTok and Instagram Reels — the product shown
              clearly, in a way that still feels like a real person&rsquo;s day.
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

        {/* Featured work */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-12">
            <span className="section-label mx-auto justify-center">Featured Work</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Featured Food &amp; Beverage Work
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              Two food and snack projects from my portfolio, in the formats I create most.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {featuredWork.map((brand) => (
              <div
                key={brand.name}
                className="fade-up rounded-2xl p-7 border border-background-200/70 bg-background-100/40"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-primary-100 text-primary-600 text-xl mb-4">
                  <i className={brand.icon} />
                </div>
                <h3 className="font-display text-2xl font-bold mb-1 text-foreground-950">
                  {brand.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider mb-3 text-primary-600">
                  {brand.work}
                </p>
                <p className="text-sm leading-relaxed text-foreground-600">
                  {brand.description}
                </p>
              </div>
            ))}
          </div>

          <div className="fade-up text-center mt-8">
            <Link to="/#portfolio" className="btn-outline">
              View Full Portfolio
            </Link>
          </div>
        </section>

        {/* Why food brands */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-14">
            <span className="section-label mx-auto justify-center">Why Me</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Why Food &amp; Beverage Brands Work With Me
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

        {/* Process */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-12">
            <span className="section-label mx-auto justify-center">Process</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              How a Food UGC Project Works
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              Four steps, one point of contact, no back-and-forth through an agency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {steps.map((item) => (
              <div key={item.step} className="service-card fade-up">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 text-primary-600 text-sm font-bold mb-4">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-bold mb-2 text-foreground-950">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-600">{item.description}</p>
              </div>
            ))}
          </div>

          <p className="fade-up text-sm md:text-base text-center text-foreground-600 max-w-2xl mx-auto mt-10">
            Typical response time to brand inquiries is 24&ndash;48 hours; rates are quoted per
            project based on deliverables.
          </p>
        </section>

        {/* Cross-links */}
        <section className="container mt-16">
          <div className="fade-up max-w-3xl mx-auto text-center">
            <p className="text-sm md:text-base text-foreground-600">
              Also looking for beauty, wellness or fashion content?{' '}
              <Link
                to="/beauty-skincare-ugc-creator"
                className="font-semibold text-primary-600 underline underline-offset-2 decoration-primary-300 hover:text-primary-700"
              >
                See my Beauty &amp; Skincare UGC page
              </Link>
              ,{' '}
              <Link
                to="/wellness-ugc-creator"
                className="font-semibold text-primary-600 underline underline-offset-2 decoration-primary-300 hover:text-primary-700"
              >
                my Wellness UGC page
              </Link>{' '}
              or{' '}
              <Link
                to="/fashion-lifestyle-ugc-creator"
                className="font-semibold text-primary-600 underline underline-offset-2 decoration-primary-300 hover:text-primary-700"
              >
                my Fashion &amp; Lifestyle UGC page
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
                Hiring a Food &amp; Beverage UGC Creator
              </h2>
              <p className="text-base max-w-xl mx-auto text-foreground-600">
                Common questions food and drink brands ask before getting started.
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
              Let&apos;s make food content that shows the product
            </h2>
            <p className="text-sm md:text-base text-foreground-600 max-w-lg mx-auto mb-7">
              Tell me about your product and the campaign you have in mind, and I&apos;ll come back
              with a concept and a clear quote.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/#contact" className="btn-primary">
                Work With Me
              </Link>
              <a href="mailto:clairegrace.ugc@gmail.com" className="btn-outline">
                Email Me
              </a>
            </div>
            <p className="text-xs text-foreground-500 mt-6">
              Or email directly at{' '}
              <a
                href="mailto:clairegrace.ugc@gmail.com"
                className="font-semibold text-primary-600 hover:text-primary-700"
              >
                clairegrace.ugc@gmail.com
              </a>
            </p>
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
                to="/blog/food-beverage-ugc-video-ideas"
                className="block rounded-xl p-5 border border-background-200/70 bg-background-50 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
              >
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                  Format Guide
                </span>
                <h3 className="font-display text-lg font-bold mt-3 mb-1 text-foreground-950">
                  Food &amp; Beverage UGC Video Ideas
                </h3>
                <p className="text-sm text-foreground-600">
                  Seven formats that actually show the product, plus what belongs in the brief.
                </p>
              </Link>
              <Link
                to="/faq"
                className="block rounded-xl p-5 border border-background-200/70 bg-background-50 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
              >
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                  FAQ
                </span>
                <h3 className="font-display text-lg font-bold mt-3 mb-1 text-foreground-950">
                  UGC Creator FAQ
                </h3>
                <p className="text-sm text-foreground-600">
                  Pricing, turnaround, deliverables and usage rights, answered.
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
                  What to include, what to leave open, and the mistakes to avoid.
                </p>
              </Link>
              <Link
                to="/blog"
                className="block rounded-xl p-5 border border-background-200/70 bg-background-50 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
              >
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                  Blog
                </span>
                <h3 className="font-display text-lg font-bold mt-3 mb-1 text-foreground-950">
                  All UGC Guides
                </h3>
                <p className="text-sm text-foreground-600">
                  Creator guides, pricing breakdowns and brand how-tos.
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