import { useEffect, useRef } from 'react';

export default function SocialHubSection() {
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
    <section ref={sectionRef} id="social" className="py-24 md:py-32 bg-background-100/40">
      <div className="container">
        <div className="fade-up text-center mb-14">
          <span className="section-label mx-auto justify-center">Follow Along</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-2 mb-4 text-foreground-950">
            Find Me Online
          </h2>
          <p className="text-base max-w-lg mx-auto text-foreground-600">
            Follow my journey, see my latest content, and connect with me on social media.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <a
            href="https://www.tiktok.com/@heyitscece188"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card fade-up group"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-foreground-950 text-background-50">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </div>
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-background-100 text-foreground-700 border border-background-200">
                @heyitscece188
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold mb-1 text-foreground-950">TikTok</h3>
            <p className="text-sm mb-6 text-foreground-600">Short-form lifestyle & wellness content</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="rounded-xl p-3 text-center bg-background-100">
                <div className="font-display text-2xl font-bold text-foreground-950">2.5M+</div>
                <div className="text-xs font-medium mt-0.5 text-foreground-500">Total Likes</div>
              </div>
              <div className="rounded-xl p-3 text-center bg-background-100">
                <div className="font-display text-2xl font-bold text-foreground-950">5.5K+</div>
                <div className="text-xs font-medium mt-0.5 text-foreground-500">Followers</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-primary-600 transition-colors group-hover:text-primary-700">
              View Profile
              <i className="ri-arrow-right-line" />
            </div>
          </a>

          <a
            href="https://www.instagram.com/clairecoakley"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card fade-up group"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary-500 to-accent-500 text-background-50">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </div>
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-background-100 text-foreground-700 border border-background-200">
                @clairecoakley
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold mb-1 text-foreground-950">Instagram</h3>
            <p className="text-sm mb-6 text-foreground-600">Personal updates & everyday moments</p>
            <div className="flex items-center gap-2 text-sm font-semibold text-primary-600 transition-colors group-hover:text-primary-700">
              View Profile
              <i className="ri-arrow-right-line" />
            </div>
          </a>
        </div>

        <div className="fade-up text-center mt-12">
          <p className="text-sm mb-3 text-foreground-500">Prefer to reach out directly?</p>
          <a href="mailto:clairegrace.ugc@gmail.com" className="btn-outline">
            clairegrace.ugc@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}