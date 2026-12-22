import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PortfolioSection from './components/PortfolioSection';
import ServicesSection from './components/ServicesSection';
import SocialHubSection from './components/SocialHubSection';
import ContactSection from './components/ContactSection';

export default function Home() {
  useSeo({
    title: 'Fashion, Lifestyle & Wellness Content Creator | Claire Coakley',
    description:
      'Claire Coakley is a Fashion, Lifestyle & Wellness Content Creator based in Maryland, making authentic short-form content for brands on TikTok and Instagram Reels.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Claire Coakley',
        jobTitle: 'Fashion, Lifestyle & Wellness Content Creator',
        url: 'https://clairegracemedia.com',
        sameAs: [
          'https://www.tiktok.com/@heyitscece188',
          'https://www.instagram.com/clairecoakley',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Maryland',
        },
        knowsAbout: ['Lifestyle', 'Wellness', 'Beauty', 'Food', 'Fitness', 'Fashion'],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Claire Coakley — Content Creator',
        url: 'https://clairegracemedia.com',
        description:
          'Claire Coakley is a Fashion, Lifestyle & Wellness Content Creator based in Maryland, making authentic short-form content for brands on TikTok and Instagram Reels.',
      },
    ],
  });

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <ServicesSection />
        <SocialHubSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}