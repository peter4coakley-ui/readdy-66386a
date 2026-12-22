import { useEffect, useRef } from 'react';

const statItems = [
  { icon: 'ri-map-pin-line', label: 'Location', value: 'Maryland' },
  { icon: 'ri-cake-line', label: 'Age', value: '21 Years Old' },
  { icon: 'ri-movie-line', label: 'Experience', value: '1+ Year' },
  { icon: 'ri-smartphone-line', label: 'Specialty', value: 'Short-Form Content' },
];

const coverNiches = [
  'Clean Ingredient Food',
  'Skincare & Beauty',
  'Wellness Routines',
  'Fitness & Active Lifestyle',
  'Everyday Products',
  'Fashion & Style',
  'Product Unboxings',
  'Voiceovers',
];

const passages = [
  {
    heading: 'Who is Claire Coakley?',
    body: 'Claire Coakley is a 21-year-old Fashion, Lifestyle & Wellness Content Creator based in Maryland. She has spent over a year creating authentic short-form content, primarily on TikTok, developing a sharp instinct for what makes videos feel native, engaging, and genuinely watchable on today\u2019s social platforms.',
  },
  {
    heading: 'What is her content style and niche?',
    body: 'Claire specializes in lifestyle, wellness, clean-ingredient food, beauty, fitness, and everyday products that slip naturally into people\u2019s routines. Her style is warm, relatable, and platform-native \u2014 content that feels like it belongs on the feed rather than like a traditional ad.',
  },
  {
    heading: 'What services does Claire offer?',
    body: 'She creates organic UGC videos, product demos and reviews, and narrated lifestyle content with voiceovers. Every deliverable \u2014 from first-impression unboxings to how-to tutorials and GRWM-style routines \u2014 is shot and edited by Claire herself, with no agency or middleman in between.',
  },
  {
    heading: 'Which brands has Claire worked with?',
    body: 'Her portfolio features collaborations with recognizable names like Clean Simple Eats, SkinnyPop Popcorn, Garnier SkinActive, and L\u2019Or\u00e9al Paris. Each project is tailored to the brand\u2019s product and audience, delivering short-form content that is built to perform on-platform.',
  },
  {
    heading: 'What platforms does Claire create for?',
    body: 'Claire produces vertical short-form video for TikTok and Instagram Reels \u2014 the two platforms where her lifestyle and wellness audience is most active. Her content is shaped around each platform\u2019s format, trends, and best practices to maximize reach and engagement.',
  },
  {
    heading: 'What is Claire\u2019s goal as a creator?',
    body: 'Her goal is simple: create content that builds genuine trust, feels authentic, and helps brands connect with their audience in a natural, relatable way \u2014 turning casual viewers into loyal customers without ever feeling like a hard sell.',
  },
];

export default function AboutSection() {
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
    <section ref={sectionRef} id="about" className="py-24 md:py-32 bg-background-50">
      <div className="container">
        <div className="fade-up mb-16 text-center">
          <span className="section-label mx-auto justify-center">About Me</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-2 text-foreground-950">
            Hi, I&apos;m Claire
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col gap-10 mb-14">
            {passages.map((passage) => (
              <div key={passage.heading} className="fade-up">
                <h3 className="font-display text-xl md:text-2xl font-bold mb-2 text-foreground-950">
                  {passage.heading}
                </h3>
                <p className="text-base md:text-lg leading-relaxed text-foreground-600">
                  {passage.body}
                </p>
              </div>
            ))}
          </div>

          <div className="fade-up flex justify-center mb-8">
            <div className="relative w-72 h-96 md:w-80 md:h-[26rem] rounded-[2rem] overflow-hidden">
              <img
                src="https://storage.readdy-site.link/project_files/c7cfc078-0aa5-4e15-9684-47278e40f6dd/eaaf378a-da45-4f23-9d12-9157ed7714a6_compressed_Maybe-_friendly_-photo.webp"
                alt="Claire Coakley"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="fade-up flex items-center justify-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse-dot" />
            <span className="text-sm font-semibold text-primary-600">Currently Accepting Collaborations</span>
          </div>

          <div className="fade-up grid grid-cols-2 gap-3 mb-10">
            {statItems.map((stat) => (
              <div key={stat.label} className="stat-card text-left flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-primary-100 text-primary-600">
                  <i className={stat.icon} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider mb-0.5 text-foreground-500">
                    {stat.label}
                  </div>
                  <div className="text-sm font-bold text-foreground-950">{stat.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="fade-up">
            <h3 className="font-display text-lg font-semibold mb-3 text-foreground-950 text-center">
              What I Cover
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {coverNiches.map((niche) => (
                <span key={niche} className="niche-pill">{niche}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}