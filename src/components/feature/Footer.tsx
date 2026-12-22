import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-12 border-t border-background-200/60 bg-background-100/40">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-sm font-bold">
                C
              </div>
              <span className="font-display text-base font-semibold text-foreground-950">
                Claire Coakley
              </span>
            </div>
            <p className="text-sm leading-relaxed text-foreground-600">
              Fashion, Lifestyle &amp; Wellness Content Creator based in Maryland. Creating authentic content that connects brands with Gen Z audiences.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 text-foreground-700">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => scrollTo('#about')}
                className="text-left text-sm transition-colors duration-200 hover:text-primary-600 text-foreground-600 cursor-pointer"
              >
                About
              </button>
              <button
                onClick={() => scrollTo('#portfolio')}
                className="text-left text-sm transition-colors duration-200 hover:text-primary-600 text-foreground-600 cursor-pointer"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollTo('#services')}
                className="text-left text-sm transition-colors duration-200 hover:text-primary-600 text-foreground-600 cursor-pointer"
              >
                Services
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="text-left text-sm transition-colors duration-200 hover:text-primary-600 text-foreground-600 cursor-pointer"
              >
                Contact
              </button>
              <Link
                to="/faq"
                className="text-left text-sm transition-colors duration-200 hover:text-primary-600 text-foreground-600"
              >
                FAQ
              </Link>
              <a
                href="https://app.nocoos.com/signin?redirect=/project"
                target="_blank"
                rel="noopener noreferrer"
                className="text-left text-sm transition-colors duration-200 hover:text-primary-600 text-foreground-600"
              >
                Admin Log In
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 text-foreground-700">
              Connect
            </h4>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.tiktok.com/@heyitscece188"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-colors duration-200 hover:text-primary-600 text-foreground-600"
              >
                TikTok — @heyitscece188
              </a>
              <a
                href="https://www.instagram.com/clairecoakley"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-colors duration-200 hover:text-primary-600 text-foreground-600"
              >
                Instagram — @clairecoakley
              </a>
              <a
                href="mailto:clairegrace.ugc@gmail.com"
                className="text-sm transition-colors duration-200 hover:text-primary-600 text-foreground-600"
              >
                clairegrace.ugc@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-background-200/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-foreground-500">
            &copy; 2026 Claire Coakley. All rights reserved.
          </p>
          <p className="text-xs text-foreground-500">
            Lifestyle &middot; Wellness &middot; Beauty &middot; Food &middot; Fitness &middot; Fashion
          </p>
        </div>

        <div className="pt-4 flex items-center justify-center">
          <a
            href="https://nocoos.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-foreground-400 transition-colors duration-200 hover:text-primary-600 cursor-pointer"
          >
            Built by <span className="font-semibold">NOCO OS</span>
          </a>
        </div>
      </div>
    </footer>
  );
}