import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: 'ri-movie-2-line',
    title: 'Organic UGC Videos',
    subtitle: 'TikTok & Instagram Reels',
    description: 'Authentic, platform-native short-form videos that feel organic and drive real engagement. Content that looks and feels like it belongs on the feed — not like an ad.',
    tags: ['TikTok Content', 'Instagram Reels', 'Vertical Format', 'Trend-Aware'],
  },
  {
    icon: 'ri-gift-line',
    title: 'Product Demos & Reviews',
    subtitle: 'Unboxings \u00b7 Tutorials \u00b7 Reviews',
    description: 'Genuine product demonstrations that build trust with your audience. From first-impression unboxings to detailed how-to tutorials — honest, relatable, and conversion-focused.',
    tags: ['Product Demonstrations', 'Unboxings', 'Product Reviews', 'Before & After'],
  },
  {
    icon: 'ri-mic-line',
    title: 'Voiceovers & Lifestyle',
    subtitle: 'Narrated Content \u00b7 Daily Routines',
    description: 'Narrated lifestyle content that integrates your brand naturally into everyday moments. Morning routines, GRWM videos, day-in-the-life content — authentic and aspirational.',
    tags: ['Voiceovers', 'Lifestyle Content', 'Routine Videos', 'GRWM Format'],
  },
];

const contentNiches = [
  { icon: 'ri-leaf-line', label: 'Wellness' },
  { icon: 'ri-brush-line', label: 'Beauty' },
  { icon: 'ri-restaurant-line', label: 'Clean Food' },
  { icon: 'ri-shirt-line', label: 'Fashion', href: '/fashion-lifestyle-ugc-creator' },
  { icon: 'ri-run-line', label: 'Fitness' },
  { icon: 'ri-star-line', label: 'Lifestyle' },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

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
    <section ref={sectionRef} id="services" className="py-24 md:py-32 bg-background-50">
      <div className="container">
        <div className="fade-up text-center mb-16">
          <span className="section-label mx-auto justify-center">What I Offer</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-2 mb-4 text-foreground-950">
            Services
          </h2>
          <p className="text-base max-w-xl mx-auto text-foreground-600">
            No stock footage. No generic scripts. Every deliverable is shot by me, for your brand — crafted to feel native, earn trust, and actually convert.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {services.map((service) => (
            <div key={service.title} className="service-card fade-up">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary-100 text-primary-600 text-2xl mb-5">
                <i className={service.icon} />
              </div>
              <h3 className="font-display text-xl font-bold mb-1 text-foreground-950">
                {service.title}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3 text-primary-600">
                {service.subtitle}
              </p>
              <p className="text-sm leading-relaxed mb-5 text-foreground-600">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full font-medium bg-background-100 text-foreground-600 border border-background-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up">
          <div className="rounded-2xl p-8 md:p-10 text-center bg-background-100/60 border border-background-200/60">
            <h3 className="font-display text-2xl font-bold mb-2 text-foreground-950">
              Content Niches
            </h3>
            <p className="text-sm mb-8 text-foreground-600">
              Brands I work best with operate in these categories
            </p>
            <div className="flex flex-wrap justify-center gap-5 md:gap-8">
              {contentNiches.map((niche) => {
                const inner = (
                  <>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-background-50 text-primary-600 text-xl border border-background-200 transition-all duration-200">
                      <i className={niche.icon} />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground-700">
                      {niche.label}
                    </span>
                  </>
                );

                return niche.href ? (
                  <Link
                    key={niche.label}
                    to={niche.href}
                    className="flex flex-col items-center gap-2 group cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-background-50 text-primary-600 text-xl border border-background-200 transition-all duration-200 group-hover:border-primary-300 group-hover:bg-primary-50">
                      <i className={niche.icon} />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground-700 group-hover:text-primary-600 transition-colors duration-200">
                      {niche.label}
                    </span>
                  </Link>
                ) : (
                  <div key={niche.label} className="flex flex-col items-center gap-2">
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}