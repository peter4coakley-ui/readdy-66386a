import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const posts = [
  {
    slug: 'one-product-five-ugc-videos',
    title: 'How to Turn One Product Into Five UGC Videos',
    excerpt:
      'How to plan, shoot and batch five different UGC videos from a single product — unboxing, demo, routine, story and tutorial — without repeating yourself.',
    date: 'December 17, 2026',
    category: 'Production',
  },
  {
    slug: 'fitness-wellness-ugc-video-ideas',
    title: 'Fitness and Wellness UGC Video Ideas That Actually Show the Product',
    excerpt:
      'Fitness and wellness UGC ideas that actually demonstrate the product — pre-workout, in-session, recovery, hydration and activewear — and how to film them to feel native.',
    date: 'December 10, 2026',
    category: 'Strategy',
  },
  {
    slug: 'food-beverage-ugc-video-ideas',
    title: 'Food and Beverage UGC Video Ideas That Actually Show the Product',
    excerpt:
      'From taste tests to recipe integrations, these food and beverage UGC formats show the product in use, plus what belongs in the brief and which claims to avoid.',
    date: 'December 3, 2026',
    category: 'Strategy',
  },
  {
    slug: 'do-you-need-a-following-to-be-a-ugc-creator',
    title: 'Do You Need a Following to Be a UGC Creator?',
    excerpt:
      'No — UGC is bought as content, not reach. What brands actually look for, where an audience does help, and how to start with zero followers.',
    date: 'November 26, 2026',
    category: 'Getting Started',
  },
  {
    slug: 'ugc-in-paid-ads',
    title: 'Using UGC in Paid Ads: Licensing, Edits and What to Test',
    excerpt:
      'UGC can carry a paid campaign, but the license, edit and platform rules decide how far. What brands should clear and test before boosting creator video.',
    date: 'November 18, 2026',
    category: 'Strategy',
  },
  {
    slug: 'skincare-ugc-video-ideas',
    title: 'Skincare UGC Video Ideas That Actually Show the Product',
    excerpt:
      'Seven skincare UGC formats that let viewers see texture, application and routine — plus what to put in the brief and the claims to avoid.',
    date: 'November 11, 2026',
    category: 'Strategy',
  },
  {
    slug: 'how-to-write-ugc-video-script',
    title: 'How to Write a UGC Video Script That Sounds Natural',
    excerpt:
      'A practical UGC script structure that still sounds like a real person — hook, demo, proof and CTA — plus the mistakes that make creator videos feel like ads.',
    date: 'November 4, 2026',
    category: 'Scriptwriting',
  },
  {
    slug: 'measure-ugc-performance',
    title: 'How to Measure UGC Performance: Metrics That Actually Matter',
    excerpt:
      'What should brands track when they run UGC? Which metrics show whether creator content is working, how to read them, and what to test next.',
    date: 'October 28, 2026',
    category: 'Strategy',
  },
  {
    slug: 'ugc-usage-rights-and-contracts',
    title: 'UGC Usage Rights & Contracts: What Creators Need to Know',
    excerpt:
      'Usage rights are the part of a UGC deal that actually changes the price. What a license covers, what a contract should say, and how to handle "unlimited usage in perpetuity".',
    date: 'October 21, 2026',
    category: 'Creator Business',
  },
  {
    slug: 'what-equipment-do-you-need-for-ugc-content',
    title: 'What Equipment Do You Need to Start UGC Content?',
    excerpt:
      'The gear you actually need to start creating UGC content in 2026, from phone and tripod to lighting and audio, without overspending.',
    date: 'October 13, 2026',
    category: 'Creator Gear',
  },
  {
    slug: 'how-to-build-a-ugc-portfolio',
    title: 'How to Build a UGC Portfolio From Scratch (No Experience Needed)',
    excerpt:
      'No paid work yet? Learn how to build a UGC portfolio from scratch with spec content, beginner-friendly niches, and tips to land your first brand deal.',
    date: 'October 6, 2026',
    category: 'Getting Started',
  },
  {
    slug: 'how-to-pitch-brands-ugc-creator',
    title: 'How to Pitch Brands as a UGC Creator: Templates That Get Replies',
    excerpt:
      'Want brands to say yes? Learn how to pitch UGC collabs with a template, what to charge, and the mistakes that get creators ignored.',
    date: 'September 29, 2026',
    category: 'Pitching',
  },
  {
    slug: 'how-much-to-charge-for-ugc',
    title: "How Much Should You Charge for UGC Content? A Beginner's Pricing Guide",
    excerpt:
      'New to UGC and unsure what to charge? Learn how pricing works, what factors matter, and realistic starter rates for TikTok and Reels.',
    date: 'September 22, 2026',
    category: 'Creator Pricing',
  },
  {
    slug: 'ugc-vs-influencer-marketing',
    title: "UGC vs Influencer Marketing: What's the Difference for Your Brand?",
    excerpt:
      "UGC vs influencer marketing: which gives your brand better ROI? A UGC creator breaks down cost, trust, and when to use each for your campaigns.",
    date: 'September 14, 2026',
    category: 'Strategy',
  },
  {
    slug: 'how-to-become-a-ugc-creator',
    title: "How to Become a UGC Creator in 2026: A Beginner's Guide",
    excerpt:
      "Want to get paid making short-form video for brands? Learn how to become a UGC creator — skills, portfolio, niches, and pitching — with no big following.",
    date: 'September 7, 2026',
    category: 'Getting Started',
  },
  {
    slug: 'how-to-work-with-ugc-creator',
    title: "How to Work with a UGC Creator: A Brand's Guide to Authentic Content in 2026",
    excerpt:
      "Learn how to work with a UGC creator in 2026. Discover what UGC is, why authentic content outperforms ads, and how to find the right creator for your brand.",
    date: 'August 31, 2026',
    category: 'Working with Creators',
  },
  {
    slug: 'how-to-create-ugc-content-that-converts',
    title: "How to Create UGC Content That Converts: A Creator's Guide",
    excerpt:
      "Claire Grace Media shares how to create UGC content that converts. Learn authentic hooks, platform-specific formats, and CTAs that turn viewers into buyers.",
    date: 'August 31, 2026',
    category: 'Content Creation',
  },
  {
    slug: 'how-to-brief-ugc-creator-2026',
    title: 'How to Brief a UGC Creator in 2026 | Brand Guide',
    excerpt:
      "Not sure how to brief a UGC creator? We break down what to include, red flags to avoid, and how to set your campaign up for high-converting results in 2026.",
    date: 'August 29, 2026',
    category: 'Briefing Guide',
  },
  {
    slug: 'ugc-creator-rates-by-platform-2026',
    title: 'UGC Creator Rates by Platform in 2026',
    excerpt:
      "How much do UGC creators charge by platform in 2026? We break down TikTok, Instagram, and YouTube rates, plus what affects pricing for brands hiring UGC creators.",
    date: 'August 28, 2026',
    category: 'Platform Pricing',
  },
  {
    slug: 'how-to-find-ugc-creator-2026',
    title: 'How to Find a UGC Creator for Your Brand in 2026',
    excerpt:
      "Learn how to find the right UGC creator for your brand. Discover what to look for in portfolios, pricing, and deliverables for authentic content.",
    date: 'August 21, 2026',
    category: 'Hiring Guide',
  },
  {
    slug: 'ugc-content-cost-guide-2026',
    title: "How Much Does UGC Content Cost in 2026? A Brand's Guide to Creator Pricing",
    excerpt:
      "Wondering what UGC content costs in 2026? We break down creator pricing by deliverable, usage rights, and platform so brands can budget with confidence.",
    date: 'August 14, 2026',
    category: 'Creator Pricing',
  },
];

const SITE_URL = ((import.meta.env.VITE_SITE_URL as string | undefined) || 'https://clairegracemedia.com').replace(/\/+$/, '');

const toIsoDate = (value: string) => {
  const parsed = new Date(`${value} UTC`);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
};

const BLOG_DESCRIPTION =
  "Read Claire Coakley's blog for tips on UGC content creation, finding creators, and pricing guides for brands.";

export default function Blog() {
  useSeo({
    title: 'UGC Creator Blog | Claire Coakley',
    description: BLOG_DESCRIPTION,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'UGC Creator Blog | Claire Coakley',
      description: BLOG_DESCRIPTION,
      url: `${SITE_URL}/blog`,
      blogPost: posts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: `${SITE_URL}/blog/${post.slug}`,
        datePublished: toIsoDate(post.date),
        articleSection: post.category,
      })),
    },
  });

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main className="pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12 text-center">
              <span className="section-label mx-auto justify-center">Blog</span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-2 text-foreground-950">
                Notes &amp; Insights
              </h1>
              <p className="text-base max-w-xl mx-auto mt-4 text-foreground-600">
                Practical guidance on UGC, creator pricing, and short-form content strategy for
                brands.
              </p>
            </div>

            <div className="space-y-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="block rounded-2xl p-6 md:p-8 border border-background-200/70 bg-background-50 transition-all duration-300 hover:border-primary-200 hover:bg-primary-50/30"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-primary-100 text-primary-700">
                      {post.category}
                    </span>
                    <span className="text-sm text-foreground-500">{post.date}</span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-3 text-foreground-950 transition-colors duration-200">
                    {post.title}
                  </h2>
                  <p className="text-sm md:text-base leading-relaxed text-foreground-600">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-primary-600">
                    Read more
                    <i className="ri-arrow-right-line" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}