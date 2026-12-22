import { useState, useEffect, useRef } from 'react';

interface PortfolioItem {
  id: number;
  brand: string;
  title: string;
  description: string;
  category: string;
  image: string;
  videoUrl?: string;
}

const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    brand: 'Clean Simple Eats',
    title: 'Unboxing & Review',
    description: 'Authentic unboxing and first-impression review of Clean Simple Eats products.',
    category: 'Wellness & Food',
    image: 'https://readdy.ai/api/search-image?query=Healthy%20organic%20food%20products%20on%20clean%20minimal%20surface%2C%20natural%20lighting%2C%20wellness%20aesthetic%2C%20warm%20tones%2C%20product%20photography%2C%20simple%20packaging&width=800&height=600&seq=portfolio-clean-eats&orientation=landscape',
    videoUrl: 'https://storage.readdy-site.link/project_files/c7cfc078-0aa5-4e15-9684-47278e40f6dd/d9602f9c-8435-4789-9d16-38b24e781bc0_Clean-Simple-Eats-Unboxing-1.mp4',
  },
  {
    id: 2,
    brand: 'SkinnyPop Popcorn',
    title: 'Product Feature',
    description: 'Natural, relatable lifestyle integration for SkinnyPop Popcorn.',
    category: 'Wellness & Food',
    image: 'https://readdy.ai/api/search-image?query=Popcorn%20snack%20product%20on%20natural%20wood%20surface%2C%20casual%20lifestyle%20setting%2C%20warm%20natural%20lighting%2C%20clean%20minimal%20background%2C%20food%20photography&width=800&height=600&seq=portfolio-skinnypop&orientation=landscape',
    videoUrl: 'https://storage.readdy-site.link/project_files/c7cfc078-0aa5-4e15-9684-47278e40f6dd/ca24e840-2521-4d5d-9255-8c8a89256227_Skinnypop-Popcorn.mp4',
  },
  {
    id: 3,
    brand: 'Garnier SkinActive',
    title: 'Skincare Demo',
    description: 'Micellar Cleansing Water demonstration — authentic skincare routine content.',
    category: 'Beauty',
    image: 'https://readdy.ai/api/search-image?query=Skincare%20products%20on%20bathroom%20counter%2C%20soft%20natural%20lighting%2C%20clean%20minimal%20aesthetic%2C%20warm%20tones%2C%20beauty%20product%20photography%2C%20elegant&width=800&height=600&seq=portfolio-garnier&orientation=landscape',
    videoUrl: 'https://storage.readdy-site.link/project_files/c7cfc078-0aa5-4e15-9684-47278e40f6dd/506f3ed0-aad5-4bff-8529-317efb77b609_Garnier-Skin-Active-Micellar-Cleansing-Water.mp4',
  },
  {
    id: 4,
    brand: "L'Or\u00E9al Paris",
    title: 'Beauty Tutorial',
    description: 'Telescopic Mascara tutorial with genuine before/after results.',
    category: 'Beauty',
    image: 'https://readdy.ai/api/search-image?query=Makeup%20products%20on%20vanity%20table%2C%20soft%20natural%20lighting%2C%20elegant%20beauty%20aesthetic%2C%20warm%20cream%20tones%2C%20cosmetic%20product%20photography%2C%20minimal&width=800&height=600&seq=portfolio-loreal&orientation=landscape',
    videoUrl: 'https://storage.readdy-site.link/project_files/c7cfc078-0aa5-4e15-9684-47278e40f6dd/1c9ec55d-6d99-4763-8688-cde44ea9d073_LOral-Telescopic-Mascara.mp4',
  },
  {
    id: 5,
    brand: 'Fashion & Lifestyle',
    title: 'Style Demo',
    description: 'Short-form fashion content showcasing everyday style.',
    category: 'Fashion & Lifestyle',
    image: 'https://readdy.ai/api/search-image?query=Fashion%20flatlay%20with%20clothing%20items%20on%20neutral%20surface%2C%20warm%20natural%20lighting%2C%20lifestyle%20aesthetic%2C%20clean%20minimal%20composition%2C%20style%20photography&width=800&height=600&seq=portfolio-fashion&orientation=landscape',
    videoUrl: 'https://storage.readdy-site.link/project_files/c7cfc078-0aa5-4e15-9684-47278e40f6dd/c471f9b2-1a3b-421a-83c9-99f62cbb34d9_Tank-top-short-form.mp4',
  },
];

const filters = ['All', 'Wellness & Food', 'Beauty', 'Fashion & Lifestyle'];

function SharePopover({ videoUrl, title, brand, onClose }: { videoUrl: string; title: string; brand: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const shareText = `Check out this ${brand} — ${title}`;
  const encodedUrl = encodeURIComponent(videoUrl);
  const encodedText = encodeURIComponent(shareText);

  const shareLinks = [
    {
      name: 'Twitter / X',
      icon: 'ri-twitter-x-line',
      url: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      name: 'Facebook',
      icon: 'ri-facebook-line',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: 'LinkedIn',
      icon: 'ri-linkedin-line',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      name: 'WhatsApp',
      icon: 'ri-whatsapp-line',
      url: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    },
    {
      name: 'Email',
      icon: 'ri-mail-line',
      url: `mailto:?subject=${encodeURIComponent(brand + ' — ' + title)}&body=${encodedText}%0A%0A${encodedUrl}`,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(videoUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for older browsers
      const input = document.createElement('input');
      input.value = videoUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${brand} — ${title}`,
          text: shareText,
          url: videoUrl,
        });
        onClose();
      } catch {
        // user cancelled
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const hasNativeShare = typeof navigator !== 'undefined' && !!navigator.share;

  return (
    <div
      ref={popoverRef}
      className="absolute bottom-full right-0 mb-2 w-64 bg-background-50 rounded-xl p-3 z-50"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.18)' }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-foreground-700">Share this video</span>
        <button
          onClick={onClose}
          className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-background-200 transition-colors cursor-pointer whitespace-nowrap"
          aria-label="Close share popover"
        >
          <i className="ri-close-line text-xs text-foreground-600"></i>
        </button>
      </div>

      {/* Native share button */}
      {hasNativeShare && (
        <button
          onClick={handleNativeShare}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap mb-2 bg-background-100/60"
        >
          <i className="ri-share-forward-line text-base text-foreground-700"></i>
          <span className="text-sm font-medium text-foreground-800">Share via...</span>
        </button>
      )}

      {/* Social platforms grid */}
      <div className="grid grid-cols-4 gap-1.5 mb-2">
        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setTimeout(onClose, 200);
            }}
            className="flex flex-col items-center gap-1 px-2 py-2.5 rounded-lg hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
            aria-label={`Share on ${link.name}`}
          >
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-background-200/70">
              <i className={`${link.icon} text-sm text-foreground-700`}></i>
            </div>
            <span className="text-[10px] leading-tight text-foreground-500">{link.name}</span>
          </a>
        ))}
      </div>

      {/* Copy link */}
      <button
        onClick={copyLink}
        className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-background-200 hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
      >
        <i className={`${copied ? 'ri-check-line' : 'ri-link'} text-sm ${copied ? 'text-green-600' : 'text-foreground-600'}`}></i>
        <span className={`text-sm font-medium ${copied ? 'text-green-600' : 'text-foreground-700'}`}>
          {copied ? 'Copied!' : 'Copy link'}
        </span>
      </button>
    </div>
  );
}

function VideoCard({ videoUrl, category, brand, title }: { videoUrl: string; category: string; brand: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showShare, setShowShare] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Autoplay blocked, user can click to play
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const toggleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowShare(!showShare);
  };

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div ref={containerRef} className="relative aspect-[9/16] overflow-hidden rounded-xl bg-background-950 group/video">
      <video
        ref={videoRef}
        src={videoUrl}
        muted
        loop
        playsInline
        onClick={handleVideoClick}
        className="w-full h-full object-cover cursor-pointer"
      />
      {/* Category badge */}
      <div className="absolute top-3 left-3">
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-background-50/90 backdrop-blur-sm text-foreground-700">
          {category}
        </span>
      </div>
      {/* Video controls */}
      <div className="absolute bottom-3 right-3 flex gap-2 items-end">
        <button
          onClick={toggleShare}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-background-950/60 backdrop-blur-sm text-foreground-50 hover:bg-background-950/85 transition-colors cursor-pointer whitespace-nowrap"
          aria-label="Share video"
        >
          <i className="ri-share-forward-line text-sm"></i>
        </button>
        <button
          onClick={toggleMute}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-background-950/60 backdrop-blur-sm text-foreground-50 hover:bg-background-950/85 transition-colors cursor-pointer whitespace-nowrap"
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        >
          <i className={`${isMuted ? 'ri-volume-mute-line' : 'ri-volume-up-line'} text-sm`}></i>
        </button>
        <button
          onClick={toggleFullscreen}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-background-950/60 backdrop-blur-sm text-foreground-50 hover:bg-background-950/85 transition-colors cursor-pointer whitespace-nowrap"
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        >
          <i className={`${isFullscreen ? 'ri-fullscreen-exit-line' : 'ri-fullscreen-line'} text-sm`}></i>
        </button>
      </div>

      {/* Share popover */}
      {showShare && (
        <SharePopover
          videoUrl={videoUrl}
          title={title}
          brand={brand}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  );
}

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);

  const filteredItems = activeFilter === 'All'
    ? portfolioData
    : portfolioData.filter((item) => item.category === activeFilter);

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

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="portfolio" className="py-24 md:py-32 bg-background-100/40">
      <div className="container">
        <div className="fade-up text-center mb-12">
          <span className="section-label mx-auto justify-center">Featured Work</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-2 mb-4 text-foreground-950">
            Portfolio
          </h2>
          <p className="text-base max-w-xl mx-auto text-foreground-600">
            Every video is shot, edited, and delivered — no agency, no middleman. Just authentic content that performs on platform.
          </p>
        </div>

        <div className="fade-up flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="portfolio-card fade-up group"
            >
              {item.videoUrl ? (
                <VideoCard videoUrl={item.videoUrl} category={item.category} brand={item.brand} title={item.title} />
              ) : (
                <div className="relative aspect-[9/16] overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-background-50/90 backdrop-blur-sm text-foreground-700">
                      {item.category}
                    </span>
                  </div>
                </div>
              )}
              <div className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider mb-1 text-primary-600">
                  {item.brand}
                </div>
                <div className="font-display text-base font-semibold text-foreground-950">
                  {item.title}
                </div>
                <div className="text-sm mt-1 leading-relaxed text-foreground-500">
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up text-center mt-14">
          <button onClick={scrollToContact} className="btn-primary">
            Work With Me
          </button>
        </div>
      </div>
    </section>
  );
}