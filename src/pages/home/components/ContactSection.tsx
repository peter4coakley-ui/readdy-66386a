import { useEffect, useRef, useState, type FormEvent } from 'react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const honeypot = formData.get('company_alt');
    if (honeypot && typeof honeypot === 'string' && honeypot.trim() !== '') {
      setStatus('success');
      form.reset();
      return;
    }

    formData.delete('company_alt');

    try {
      const response = await fetch('https://readdy.ai/api/form/d9c1guuc87cp3jcuj6g0', {
        method: 'POST',
        body: formData,
      });

      const responseText = await response.text();
      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = null;
      }

      const serverMsg =
        parsed?.meta?.message ||
        parsed?.message ||
        parsed?.meta?.detail ||
        responseText;

      if (
        response.ok &&
        parsed?.code === 'OK' &&
        !serverMsg.toLowerCase().includes('spam')
      ) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMsg(serverMsg || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="py-24 md:py-32 bg-background-50">
      <div className="container">
        <div className="fade-up text-center mb-14">
          <span className="section-label mx-auto justify-center">Brand Partnerships</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-2 mb-4 text-foreground-950">
            Let&apos;s Work Together
          </h2>
          <p className="text-base max-w-xl mx-auto mb-4 text-foreground-600">
            Currently accepting UGC collaborations and brand partnerships. Tell me about your campaign and I&apos;ll get back to you within 24–48 hours.
          </p>
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse-dot" />
            <span className="text-sm font-semibold text-primary-600">Open for collaborations</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
          <div className="fade-up flex flex-col gap-6 lg:col-span-1">
            <div className="rounded-2xl p-6 border border-background-200/60 bg-background-50">
              <h3 className="font-display text-lg font-bold mb-5 text-foreground-950">Contact Info</h3>
              <div className="flex flex-col gap-4">
                <a href="mailto:clairegrace.ugc@gmail.com" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-primary-100 text-primary-600">
                    <i className="ri-mail-line" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider mb-0.5 text-foreground-500">Email</div>
                    <div className="text-sm font-medium group-hover:text-primary-600 transition-colors text-foreground-700">
                      clairegrace.ugc@gmail.com
                    </div>
                  </div>
                </a>
                <a
                  href="https://www.tiktok.com/@heyitscece188"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-primary-100 text-primary-600">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider mb-0.5 text-foreground-500">TikTok</div>
                    <div className="text-sm font-medium group-hover:text-primary-600 transition-colors text-foreground-700">
                      @heyitscece188
                    </div>
                  </div>
                </a>
                <a
                  href="https://www.instagram.com/clairecoakley"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-primary-100 text-primary-600">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider mb-0.5 text-foreground-500">Instagram</div>
                    <div className="text-sm font-medium group-hover:text-primary-600 transition-colors text-foreground-700">
                      @clairecoakley
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="rounded-2xl p-6 border border-background-200/60 bg-background-50">
              <h3 className="font-display text-lg font-bold mb-2 text-foreground-950">Response Time</h3>
              <p className="text-sm text-foreground-600">
                I typically respond to all brand inquiries within <strong className="text-foreground-800">24–48 hours</strong>. For urgent projects, mention it in your message.
              </p>
            </div>
          </div>

          <div className="fade-up lg:col-span-2">
            <form
              id="brand-partnership-inquiry"
              data-readdy-form
              onSubmit={handleSubmit}
              className="rounded-2xl p-8 border border-background-200/60 bg-background-50"
            >
              <h3 className="font-display text-xl font-bold mb-6 text-foreground-950">
                Brand Partnership Inquiry
              </h3>

              <input
                type="text"
                name="company_alt"
                className="company_alt"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                readOnly
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="form-label">Brand / Company Name *</label>
                  <input required name="brand_name" className="form-input" placeholder="Your brand name" type="text" />
                </div>
                <div>
                  <label className="form-label">Your Name *</label>
                  <input required name="contact_name" className="form-input" placeholder="Contact person" type="text" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="form-label">Email Address *</label>
                  <input required name="email" className="form-input" placeholder="your@email.com" type="email" />
                </div>
                <div>
                  <label className="form-label">Website / Social Handle</label>
                  <input name="website" className="form-input" placeholder="yourwebsite.com or @handle" type="text" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="form-label">Campaign Type *</label>
                  <select required name="campaign_type" className="form-input" defaultValue="">
                    <option value="" disabled>Select type...</option>
                    <option value="UGC Video">UGC Video</option>
                    <option value="Product Review">Product Review</option>
                    <option value="Unboxing">Unboxing</option>
                    <option value="Instagram Reel">Instagram Reel</option>
                    <option value="TikTok Content">TikTok Content</option>
                    <option value="Voiceover">Voiceover</option>
                    <option value="Lifestyle Content">Lifestyle Content</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Content Niche *</label>
                  <select required name="content_niche" className="form-input" defaultValue="">
                    <option value="" disabled>Select niche...</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Wellness">Wellness</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Food & Nutrition">Food & Nutrition</option>
                    <option value="Fitness">Fitness</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="form-label">Budget Range *</label>
                  <select required name="budget" className="form-input" defaultValue="">
                    <option value="" disabled>Select range...</option>
                    <option value="Under $100">Under $100</option>
                    <option value="$100 - $300">$100 – $300</option>
                    <option value="$300 - $500">$300 – $500</option>
                    <option value="$500 - $1,000">$500 – $1,000</option>
                    <option value="$1,000+">$1,000+</option>
                    <option value="Let's Discuss">Let&apos;s Discuss</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Project Timeline *</label>
                  <select required name="timeline" className="form-input" defaultValue="">
                    <option value="" disabled>Select timeline...</option>
                    <option value="ASAP">ASAP</option>
                    <option value="Within 2 weeks">Within 2 weeks</option>
                    <option value="Within a month">Within a month</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label">Campaign Details *</label>
                <textarea
                  required
                  name="campaign_details"
                  className="form-input"
                  rows={4}
                  maxLength={500}
                  placeholder="Tell me about your brand, campaign goals, product, and any specific content requirements..."
                />
                <p className="text-xs text-foreground-400 mt-1">Maximum 500 characters</p>
              </div>

              <div className="mb-6">
                <label className="form-label">How did you find me?</label>
                <input name="referral" className="form-input" placeholder="TikTok, Instagram, referral, etc." type="text" />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary w-full justify-center text-base py-3.5 disabled:opacity-60"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
              </button>

              {status === 'success' && (
                <p className="mt-4 text-sm text-center text-primary-600 font-medium">
                  Thank you! Your inquiry has been sent. I&apos;ll get back to you within 24–48 hours.
                </p>
              )}
              {status === 'error' && (
                <p className="mt-4 text-sm text-center text-red-600 font-medium">
                  {errorMsg}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}