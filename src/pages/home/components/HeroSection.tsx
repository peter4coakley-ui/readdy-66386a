import { useEffect, useRef } from 'react';

const niches = ['Lifestyle', 'Wellness', 'Beauty', 'Food', 'Fitness', 'Fashion'];

export default function HeroSection() {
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

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-background-50">
      <div className="container relative z-10 pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="flex flex-col items-center text-center min-h-[calc(100vh-10rem)]">
          <div className="flex flex-col items-center order-1 w-full">
            <div className="fade-up">
              <span className="section-label mx-auto justify-center">Content Creator &middot; Maryland</span>
            </div>
            <div className="fade-up">
              <h1 className="font-display font-bold leading-[1.1] mb-4 text-foreground-950">
                <span className="block text-5xl md:text-6xl xl:text-7xl">
                  Claire
                  <br />
                  <span className="gradient-text">Coakley</span>
                </span>
                <span className="block mt-3 text-xl md:text-2xl font-sans font-semibold text-foreground-800">
                  &mdash; Fashion, Lifestyle &amp; Wellness Content Creator in Maryland
                </span>
              </h1>
            </div>
            <div className="fade-up">
              <p className="text-lg md:text-xl font-semibold mb-4 tracking-tight text-foreground-800">
                Fashion, Lifestyle & Wellness Content Creator
              </p>
            </div>
            <div className="fade-up">
              <p className="text-base md:text-lg leading-relaxed mb-8 max-w-lg text-foreground-600">
                I make short-form content that actually converts — authentic, platform-native videos that build real trust between your brand and today&apos;s audiences.
              </p>
            </div>
            <div className="fade-up flex flex-wrap justify-center gap-2 mb-10">
              {niches.map((niche) => (
                <span key={niche} className="niche-pill">{niche}</span>
              ))}
            </div>
            <div className="fade-up flex flex-wrap justify-center gap-3">
              <button onClick={() => scrollTo('#portfolio')} className="btn-primary">
                View Portfolio
              </button>
              <button onClick={() => scrollTo('#contact')} className="btn-outline">
                Work With Me
              </button>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}