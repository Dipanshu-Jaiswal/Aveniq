import { useEffect } from 'react';
import { getCanonicalUrl, getStructuredData, type PageSeo } from '../../constants/seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data: unknown[]): void {
  const existing = document.head.querySelectorAll('script[data-aveniq-ld="true"]');
  existing.forEach((node) => node.remove());

  data.forEach((item) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-aveniq-ld', 'true');
    script.textContent = JSON.stringify(item);
    document.head.appendChild(script);
  });
}

export default function Seo({ path, title, description, ogType = 'website' }: PageSeo) {
  useEffect(() => {
    const canonical = getCanonicalUrl(path);
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertCanonical(canonical);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', 'Aveniq');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    upsertJsonLd(getStructuredData(path));
  }, [path, title, description, ogType]);

  return null;
}
