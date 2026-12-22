import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const contentTypes = [
  {
    icon: 'ri-play-circle-line',
    title: 'Product Demos',
    description:
      'Hands-on demonstrations that show how a beauty or skincare product actually works — texture, application, and real results in natural light.',
  },
  {
    icon: 'ri-gift-line',
    title: 'Unboxings',
    description:
      'First-impression unboxings that build excitement and show packaging, feel, and the little details that make a brand feel premium.',
  },
  {
    icon: 'ri-user-smile-line',
    title: 'GRWM Routines',
    description:
      'Get-ready-with-me content that weaves your product naturally into an everyday routine, so it feels like a genuine part of her day.',
  },
  {
    icon: 'ri-book-open-line',
    title: 'Tutorials',
    description:
      'Step-by-step how-to videos — from skincare layering to makeup application — that teach while they sell.',
  },
  {
    icon: 'ri-contrast-drop-2-line',
    title: 'Before & After',
    description:
      'Authentic before-and-after results that show visible change, the most convincing proof in beauty and skincare.',
  },
  {
    icon: 'ri-smartphone-line',
    title: 'TikTok & Reels Native',
    description:
      'Every piece is shot vertical in 9:16 and built for TikTok and Instagram Reels — the hooks, pacing, and captions platforms reward.',
  },
];

const brands = [
  {
    name: 'Garnier SkinActive',
    work: 'Micellar Cleansing Water demonstration',
    description:
      'An authentic skincare routine showing real application and results of Garnier SkinActive Micellar Cleansing Water.',
  },
  {
    name: "L'Or\u00E9al Paris",
    work: 'Telescopic Mascara tutorial',
    description:
      'A genuine before-and-after mascara tutorial highlighting real, visible results for L\u2019Or\u00E9al Paris Telescopic.',
  },
];

const reasons = [
  {
    icon: 'ri-magic-line',
    title: 'Authentic, Platform-Native Content',
    description:
      'No stiff scripts or stock-footage vibes. Every video feels like it belongs in the feed — which is exactly why beauty audiences trust it and brands see it perform.',
  },
  {
    icon: 'ri-user-line',
    title: 'No Agency, No Middleman',
    description:
      'You work directly with me, the creator. Nothing gets lost in translation, feedback is fast, and you get one consistent voice across every deliverable.',
  },
  {
    icon: 'ri-leaf-line',
    title: 'Built for Beauty & Wellness',
    description:
      'Beauty and skincare is my space. I know the hooks, textures, and storytelling that make these products land — without over-scripting the magic out of them.',
  },
];

const faqs = [
  {
    q: 'What is a beauty UGC creator?',
    a: 'A beauty UGC creator produces authentic, short-form video content for beauty and skincare brands — product demos, unboxings, tutorials, and before-and-after results — that brands can use as organic posts or paid ads. The focus is on content that feels genuine and native to TikTok and Instagram, rather than a polished commercial.',
  },
  {
    q: 'What skincare content do you create?',
    a: 'I create skincare content that shows products in real use: application routines, texture and consistency close-ups, honest first impressions, and before-and-after results. Everything is shot in natural light for a clean, believable look that skincare audiences respond to.',
  },
  {
    q: 'Which platforms do you create beauty content for?',
    a: 'I create vertical, short-form content for TikTok and Instagram Reels. Every video is shot in 9:16 format with platform-native hooks, pacing, and captions so it performs organically and as paid creative.',
  },
  {
    q: 'Can beauty brands use your content as paid ads?',
    a: 'Yes. Paid-ad usage rights and whitelisting are available, and they are one of the most effective ways to run UGC since it typically outperforms traditional ad creative on cost per click. Just let me know your plans up front so usage rights can be included in your quote.',
  },
  {
    q: 'How much does it cost to hire a beauty UGC creator?',
    a: 'Rates depend on the number of videos, the platform, turnaround time, and usage rights. A single organic video is the most affordable starting point, while bundles and paid-ad rights add cost. I\u2019ll always provide a clear, itemized quote before we start so there are no surprises.',
  },
  {
    q: 'How do I get started working with you?',
    a: 'Head to my Work With Me page and share a quick note about your brand, product, and goals. I\u2019ll follow up with next steps and a tailored quote for your beauty or skincare campaign.',
  },
];

export default function BeautySkincareUgcCreator() {
  const sectionRef = useRef<HTMLElement>(null);

  useSeo({
    title: 'Beauty & Skincare UGC Creator in Maryland | Claire Coakley',
    description:
      'Hire Claire Coakley — a beauty UGC creator and skincare UGC creator in Maryland crafting authentic product demos, GRWM routines, and tutorials for TikTok and Instagram Reels.',
    canonicalUrl: 'https://clairegracemedia.com/beauty-skincare-ugc-creator',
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
            <span className="section-label mx-auto justify-center">Beauty &amp; Skincare UGC</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mt-2 mb-5 text-foreground-950">
              Beauty &amp; Skincare UGC Creator in Maryland
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-foreground-600 max-w-2xl mx-auto mb-8">
              I&apos;m Claire Coakley — a beauty and skincare UGC creator based in Maryland. I create
              authentic, platform-native short-form content that helps beauty brands earn trust,
              stop the scroll, and turn viewers into customers on TikTok and Instagram Reels.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/#contact" className="btn-primary">
                Work With Me
              </Link>
              <Link to="/#portfolio" className="btn-outline">
                View Beauty Work
              </Link>
            </div>
          </div>

          <div className="fade-up mt-14 max-w-5xl mx-auto">
            <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden border border-background-200/60">
              <img
                src="https://readdy.ai/api/search-image?query=Soft%20minimal%20beauty%20and%20skincare%20flat%20lay%20on%20warm%20beige%20linen%20surface%2C%20elegant%20glass%20serum%20bottles%20and%20blush%20pink%20cosmetic%20products%2C%20delicate%20dried%20florals%2C%20warm%20natural%20morning%20light%20with%20gentle%20shadows%2C%20luxury%20editorial%20product%20photography%2C%20clean%20airy%20composition%2C%20refined%20feminine%20aesthetic&width=1600&height=900&seq=beauty-ugc-hero&orientation=landscape"
                alt="Beauty and skincare products styled on a warm linen surface"
                title="Beauty & skincare UGC creator in Maryland"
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
              Beauty &amp; Skincare Content I Create
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              From first impressions to full routines, every format is crafted for TikTok and
              Instagram Reels — authentic, native, and built to convert.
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

        {/* Brands */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-12">
            <span className="section-label mx-auto justify-center">Trusted By</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Beauty Brands I&apos;ve Worked With
            </h2>
            <p className="text-base max-w-xl mx-auto text-foreground-600">
              I&apos;ve created authentic beauty and skincare content for recognized names in the
              industry.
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

        {/* Why Beauty Brands */}
        <section className="container mt-24 md:mt-32">
          <div className="fade-up text-center mb-14">
            <span className="section-label mx-auto justify-center">Why Me</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
              Why Beauty Brands Work With Me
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

        {/* FAQ */}
        <section className="container mt-24 md:mt-32">
          <div className="max-w-3xl mx-auto">
            <div className="fade-up text-center mb-12">
              <span className="section-label mx-auto justify-center">FAQ</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
                Hiring a Beauty UGC Creator
              </h2>
              <p className="text-base max-w-xl mx-auto text-foreground-600">
                Common questions beauty and skincare brands ask before getting started.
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
              Ready to create beauty content that converts?
            </h2>
            <p className="text-sm md:text-base text-foreground-600 max-w-lg mx-auto mb-7">
              Let&apos;s bring your beauty or skincare product to life with authentic, platform-native
              content your audience will actually trust.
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
        </section>
      </main>
      <Footer />
    </div>
  );
}