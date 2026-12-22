import { useEffect } from 'react';

interface UseSeoOptions {
  title: string;
  description: string;
  keywords?: string | string[];
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  canonicalUrl?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
}

const SITE_NAME = 'Claire Coakley — UGC Creator';
const FALLBACK_SITE_URL = 'https://clairegracemedia.com';
const DEFAULT_OG_IMAGE =
  'https://readdy.ai/api/search-image?query=Warm%20minimal%20lifestyle%20and%20wellness%20aesthetic%20flat%20lay%20with%20soft%20ivory%20linen%20background%2C%20gentle%20golden%20morning%20light%2C%20natural%20eucalyptus%20sprigs%2C%20clean%20glass%20skincare%20bottles%2C%20delicate%20blush%20pink%20accents%2C%20airy%20editorial%20composition%20with%20generous%20negative%20space%2C%20high%20end%20brand%20photography%2C%20calm%20inviting%20serene%20mood&width=1200&height=630&seq=og-image-home&orientation=landscape';

const RAW_SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? '';
const SITE_URL = (RAW_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, '');

const MANAGED_META = 'data-seo-managed';

function removeDuplicateTags(attr: 'name' | 'property', key: string) {
  const nodes = document.head.querySelectorAll(`meta[${attr}="${key}"]`);
  nodes.forEach((node, index) => {
    if (index > 0) node.remove();
  });
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  removeDuplicateTags(attr, key);
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(MANAGED_META, 'true');
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  document.head.querySelectorAll(`meta[${attr}="${key}"]`).forEach((node) => node.remove());
}

function upsertCanonical(href: string) {
  const links = document.head.querySelectorAll('link[rel="canonical"]');
  links.forEach((link, index) => {
    if (index > 0) link.remove();
  });

  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '' ? '/' : path;
}

function toAbsoluteUrl(value: string) {
  if (/^https?:\/\//i.test(value)) {
    const afterProtocol = value.indexOf('//') + 2;
    const pathStart = value.indexOf('/', afterProtocol);
    const path = pathStart === -1 ? '/' : value.slice(pathStart);
    return `${SITE_URL}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;
  }
  const path = value.startsWith('/') ? value : `/${value}`;
  return `${SITE_URL}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;
}

function buildKeywords(title: string) {
  const segments = title
    .split(/[|—–:]/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0 && part.toLowerCase() !== 'claire coakley');

  const unique = Array.from(new Set(segments));
  return (unique.length > 0 ? unique : ['UGC creator', 'UGC content']).slice(0, 6).join(', ');
}

function resolveOgType(pathname: string, provided?: UseSeoOptions['ogType']) {
  if (provided) return provided;
  return pathname.startsWith('/blog/') ? 'article' : 'website';
}

export function useSeo({
  title,
  description,
  keywords,
  jsonLd,
  canonicalUrl,
  ogImage,
  ogImageAlt,
  ogType,
  noIndex = false,
}: UseSeoOptions) {
  const jsonLdList = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const keywordDependency = Array.isArray(keywords) ? keywords.join(', ') : keywords ?? '';

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = title;

    const pathname = currentPath();
    const image = ogImage ?? DEFAULT_OG_IMAGE;
    const imageAlt = ogImageAlt ?? title;
    const canonical = canonicalUrl ? toAbsoluteUrl(canonicalUrl) : toAbsoluteUrl(pathname);
    const resolvedOgType = resolveOgType(pathname, ogType);
    const keywordContent = keywordDependency || buildKeywords(title);

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywordContent);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertCanonical(canonical);

    // Open Graph
    upsertMeta('property', 'og:type', noIndex ? 'website' : resolvedOgType);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:alt', imageAlt);
    upsertMeta('property', 'og:locale', 'en_US');

    // Twitter Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);
    upsertMeta('name', 'twitter:image:alt', imageAlt);

    if (ogImage) {
      removeMeta('property', 'og:image:width');
      removeMeta('property', 'og:image:height');
    } else {
      upsertMeta('property', 'og:image:width', '1200');
      upsertMeta('property', 'og:image:height', '630');
    }

    document.querySelectorAll('script[data-page-jsonld]').forEach((node) => node.remove());

    jsonLdList.forEach((item, index) => {
      const script = document.createElement('script');
      script.setAttribute('data-page-jsonld', 'true');
      script.id = `page-jsonld-${index}`;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(item);
      document.head.appendChild(script);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, keywordDependency, canonicalUrl, ogImage, ogImageAlt, ogType, noIndex, JSON.stringify(jsonLdList)]);
}