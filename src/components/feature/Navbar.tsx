import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav-scrolled' : 'glass-nav'
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button
            onClick={() => scrollTo('#home')}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-sm font-bold transition-transform duration-200 group-hover:scale-110">
              C
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-foreground-950">
              Claire Coakley
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-primary-100/70 hover:text-primary-600 text-foreground-700 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/blog"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-primary-100/70 hover:text-primary-600 text-foreground-700"
            >
              Blog
            </Link>
            <Link
              to="/faq"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-primary-100/70 hover:text-primary-600 text-foreground-700"
            >
              FAQ
            </Link>
            <Link
              to="/beauty-skincare-ugc-creator"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-primary-100/70 hover:text-primary-600 text-foreground-700"
            >
              Beauty UGC
            </Link>
            <Link
              to="/wellness-ugc-creator"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-primary-100/70 hover:text-primary-600 text-foreground-700"
            >
              Wellness UGC
            </Link>
            <Link
              to="/fashion-lifestyle-ugc-creator"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-primary-100/70 hover:text-primary-600 text-foreground-700"
            >
              Fashion UGC
            </Link>
            <Link
              to="/food-beverage-ugc-creator"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-primary-100/70 hover:text-primary-600 text-foreground-700"
            >
              Food UGC
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://www.tiktok.com/@heyitscece188"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 hover:bg-primary-100/70 text-foreground-700 hover:text-primary-600"
              aria-label="TikTok"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/clairecoakley"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 hover:bg-primary-100/70 text-foreground-700 hover:text-primary-600"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
            <button onClick={() => scrollTo('#contact')} className="btn-primary">
              Work With Me
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-foreground-800 cursor-pointer"
            aria-label="Menu"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-foreground-800 rounded transition-all duration-200 ${
                  mobileOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-foreground-800 rounded transition-all duration-200 ${
                  mobileOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-foreground-800 rounded transition-all duration-200 ${
                  mobileOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-background-200/70">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-left text-foreground-700 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <Link
                to="/blog"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-left text-foreground-700 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
              >
                Blog
              </Link>
              <Link
                to="/faq"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-left text-foreground-700 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
              >
                FAQ
              </Link>
              <Link
                to="/beauty-skincare-ugc-creator"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-left text-foreground-700 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
              >
                Beauty UGC
              </Link>
              <Link
                to="/wellness-ugc-creator"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-left text-foreground-700 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
              >
                Wellness UGC
              </Link>
              <Link
                to="/fashion-lifestyle-ugc-creator"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-left text-foreground-700 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
              >
                Fashion UGC
              </Link>
              <Link
                to="/food-beverage-ugc-creator"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-left text-foreground-700 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
              >
                Food UGC
              </Link>
            </nav>
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-background-200/70 px-4">
              <a
                href="https://www.tiktok.com/@heyitscece188"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-background-100 text-foreground-700"
                aria-label="TikTok"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/clairecoakley"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-background-100 text-foreground-700"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>
              <button onClick={() => scrollTo('#contact')} className="btn-primary flex-1 justify-center">
                Work With Me
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}