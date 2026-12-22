import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const contentTypes = [
  {
    icon: 'ri-heart-pulse-line',
    title: 'Wellness Routines',
    description:
      'Morning-to-night wellness routines that weave your product into real habits — the kind of content that makes viewers feel like they could do it too.',
  },
  {
    icon: 'ri-restaurant-line',
    title: 'Clean-Ingredient Food',
    description:
      'Honest food content around clean, feel-good ingredients — taste tests, simple recipes, and day-in-the-life eats that feel genuine, never staged.',
  },
  {
    icon: 'ri-run-line',
    title: 'Fitness & Active Lifestyle',
    description:
      'Movement-forward content — workouts, gym-to-grocery runs, and active-lifestyle moments that connect your product to feeling strong and energized.',
  },
  {
    icon: 'ri-sun-line',
    title: 'Daily Routines',
    description:
      'Real day-in-the-life videos that show how a product fits into an actual schedule, so it reads as a genuine part of her life rather than an ad.',
  },
  {
    icon: 'ri-user-smile-line',
    title: 'GRWM-Style Videos',
    description:
      'Get-ready-with-me content that naturally features your product while keeping the tone warm, casual, and totally native to the feed.',
  },
  {
    icon: 'ri-smartphone-line',
    title: 'TikTok & Reels Native',
    description:
      'Every piece is shot vertical in 9:16 and built for TikTok and Instagram Reels — with the hooks, pacing, and captions the platforms actually reward.',
  },
];

const brands = [
  {
    name: 'Clean Simple Eats',
    work: 'Clean-ingredient food & recipe content',
    description:
      'Authentic food content showcasing clean-ingredient recipes and everyday eats, shot in a warm, relatable style that feels true to the brand.',
  },
  {
    name: 'SkinnyPop Popcorn',
    work: 'Better-for-you snack content',
    description:
      'Genuine, snackable lifestyle content that positions SkinnyPop Popcorn as an easy, feel-good choice for real everyday moments.',
  },
];

const reasons = [
  {
    icon: 'ri-magic-line',
    title: 'Authentic, Platform-Native Content',
    description:
      'No stiff scripts or commercial vibes. Every video feels like it belongs in the feed — which is exactly why wellness audiences trust it and brands see it perform.',
  },
  {
    icon: 'ri-user-line',
    title: 'No Agency, No Middleman',
    description:
      'You work directly with me, the creator. Nothing gets lost in translation, feedback is fast, and you get one consistent voice across every deliverable.',
  },
  {
    icon: 'ri-leaf-line',
    title: 'Built for Wellness & Lifestyle',
    description:
      'Wellness and lifestyle is my space. I know the hooks, storytelling, and routines that make better-for-you brands land — without over-scripting the authenticity out of them.',
  },
];

const faqs = [
  {
    q: 'What is a wellness UGC creator?',
    a: 'A wellness UGC creator produces authentic, short-form video content for wellness, food, and active-lifestyle brands — wellness routines, clean-ingredient food content, fitness moments, and daily routines — that brands can use as organic posts or paid ads. The focus is on content that feels genuine and native to TikTok and Instagram, rather than a polished commercial.',
  },
  {
    q: 'What wellness content do you create?',
    a: 'I create wellness content that shows products in real use: morning and evening routines, clean-ingredient food and recipe videos, fitness and active-lifestyle content, daily routines, and GRWM-style videos. Everything is shot to feel warm, relatable, and believable for wellness audiences.',
  },
  {
    q: 'Which platforms do you create wellness content for?',
    a: 'I create vertical, short-form content for TikTok and Instagram Reels. Every video is shot in 9:16 format with platform-native hooks, pacing, and captions so it performs both organically and as paid creative.',
  },
  {
    q: 'Can wellness brands use your content as paid ads?',
    a: 'Yes. Paid-ad usage rights and whitelisting are available, and they are one of the most effective ways to run UGC since it typically outperforms traditional ad creative on cost per click. Just let me know your plans up front so usage rights can be included in your quote.',
  },
  {
    q: 'How much does it cost to hire a wellness UGC creator?',
    a: 'Rates depend on the number of videos, the platform, turnaround time, and usage rights. A single organic video is the most affordable starting point, while bundles and paid-ad rights add cost. I\u2019ll always provide a clear, itemized quote before we start so there are no surprises.',
  },
  {
    q: 'How do I get started working with you?',
    a: 'Head to my Work With Me page and share a quick note about your brand, product, and goals. I\u2019ll follow up with next steps and a tailored quote for your wellness or food campaign.',
  },
];

export default function WellnessUgcCreator() {
  const sectionRef = useRef<HTMLElement>(null);

  useSeo({
    title: 'Wellness UGC Creator in Maryland | Claire Coakley',
    description:
      'Hire Claire Coakley — a wellness UGC creator in Maryland crafting authentic wellness routines, clean-ingredient food, and lifestyle content for TikTok and Instagram Reels.',
    canonicalUrl: 'https://clairegracemedia.com/wellness-ugc-creator',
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
            <span className="section-label mx-auto justify-center">Wellness UGC</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mt-2 mb-5 text-foreground-950">
              Wellness UGC Creator
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-foreground-600 max-w-2xl mx-auto mb-8">
              I&apos;m Claire Coakley — a wellness UGC creator based in Maryland. I create warm,
              relatable, platform-native short-form content that helps wellness, food, and
              active-lifestyle brands feel genuine, stop the scroll, and turn viewers into loyal
              customers on TikTok and Instagram Reels.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/#contact" className="btn-primary">
                Work With Me
              </Link>
              <Link to="/#portfolio" className="btn-outline">
                View Wellness Work
              </Link>
            </div>
          </div>

          <div className="fade-up mt-14 max-w-5xl mx-auto">
            <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden border border-background-200/60">
              <img
                src="https://readdy.ai/api/search-image?query=Warm%20wellness%20flat%20lay%20on%20soft%20beige%20linen%2C%20fresh%20green%20smoothie%20in%20a%20glass%2C%20bowl%20of%20clean-ingredient%20granola%20with%20berries%2C%20rolled%20yoga%20mat%20and%20small%20plant%2C%20natural%20morning%20light%20with%20gentle%20shadows%2C%20calm%20lifestyle%20editorial%20photography%2C%20airy%20organic%20composition%2C%20cozy%20neutral%20tones&width=1600&height=900&seq=wellness-ugc-hero&orientation=landscape"
                alt="Wellness and clean-ingredient food styled on a warm linen surface"
                title="Wellness UGC creator in Maryland"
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
              Wellness Content I Create
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              From everyday routines to clean-ingredient food, every format is crafted for TikTok
              and Instagram Reels — authentic, native, and built to convert.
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

        {/* Platforms */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-12">
            <span className="section-label mx-auto justify-center">Platforms</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Where My Wellness Content Lives
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              Every video is built vertical and native to the two platforms where wellness
              audiences scroll most.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="fade-up rounded-2xl p-7 border border-background-200/70 bg-background-100/40">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-primary-100 text-primary-600 text-xl mb-4">
                <i className="ri-tiktok-line" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2 text-foreground-950">TikTok</h3>
              <p className="text-sm leading-relaxed text-foreground-600">
                Hook-first, fast-paced vertical content built for the For You Page — routine
                videos, food content, and casual GRWM moments that feel effortless and real.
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
                Polished-but-authentic reels shot in 9:16 — lifestyle routines, clean-ingredient
                food, and active-lifestyle content tuned for Reels&apos; pacing and captions.
              </p>
            </div>
          </div>
        </section>

        {/* Brands */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-12">
            <span className="section-label mx-auto justify-center">Trusted By</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Wellness &amp; Food Brands I&apos;ve Worked With
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              I&apos;ve created authentic wellness and food content for recognized better-for-you
              brands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="fade-up rounded-2xl p-7 border border-background-200/70 bg-background-100/40"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-primary-100 text-primary-600 text-xl mb-4">
                  <i className="ri-vip-diamond-line" />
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
        </section>

        {/* Why Wellness Brands */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-14">
            <span className="section-label mx-auto justify-center">Why Me</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Why Wellness Brands Work With Me
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reasons.map((reason) => (
              <div key={reason.title} className="service-card fade-up">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary-100 text-primary-600 text-2xl mb-5">
                  <i className={reason.icon} />
                </div>
                <h3 className="font-display text-xl font-bold mb-2 text-foreground-950">
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-link */}
        <section className="container mt-16">
          <div className="fade-up max-w-3xl mx-auto text-center">
            <p className="text-sm md:text-base text-foreground-600">
              Also looking for beauty or skincare content?{' '}
              <Link
                to="/beauty-skincare-ugc-creator"
                className="font-semibold text-primary-600 underline underline-offset-2 decoration-primary-300 hover:text-primary-700"
              >
                See my Beauty &amp; Skincare UGC page
              </Link>{' '}
              for product demos, GRWM routines, and tutorials — or explore{' '}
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
                Hiring a Wellness UGC Creator
              </h2>
              <p className="text-base max-w-xl mx-auto text-foreground-600">
                Common questions wellness, food, and lifestyle brands ask before getting started.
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
              Ready to create wellness content that converts?
            </h2>
            <p className="text-sm md:text-base text-foreground-600 max-w-lg mx-auto mb-7">
              Let&apos;s bring your wellness, food, or lifestyle product to life with authentic,
              platform-native content your audience will actually trust.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/#contact" className="btn-primary">
                Work With Me
              </Link>
              <Link to="/#services" className="btn-outline">
                View Services
              </Link>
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
                  From brief to delivery — what a great wellness partnership looks like.
                </p>
              </Link>
              <Link
                to="/blog/how-to-create-ugc-content-that-converts"
                className="block rounded-xl p-5 border border-background-200/70 bg-background-50 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
              >
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                  Content Creation
                </span>
                <h3 className="font-display text-lg font-bold mt-3 mb-1 text-foreground-950">
                  How to Create UGC Content That Converts
                </h3>
                <p className="text-sm text-foreground-600">
                  Hooks, formats, and CTAs that turn viewers into buyers.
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