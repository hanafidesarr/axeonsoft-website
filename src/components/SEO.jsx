import { useEffect } from 'react';

/**
 * Lightweight, high-performance SEO component.
 * Injects dynamic page title, meta description, keywords, Open Graph,
 * Twitter cards, canonical tags, and JSON-LD schema without external bloat.
 */
export default function SEO({
  title,
  description,
  keywords,
  canonicalPath = '',
  ogImage = '/axeonsoft-round-logo.png',
  ogType = 'website',
  schema = null,
  lang = 'en'
}) {
  const siteUrl = 'https://axeonsoft.com';
  // Strip existing language slug or leading/trailing slashes to get pure relative path
  const purePath = (canonicalPath || '')
    .trim()
    .replace(/^\/(en|id)(\/|$)/, '')
    .replace(/^\/+|\/+$/g, '');
  const pathSuffix = purePath ? `/${purePath}` : '';

  const fullCanonical = `${siteUrl}/${lang}${pathSuffix}`;
  const enUrl = `${siteUrl}/en${pathSuffix}`;
  const idUrl = `${siteUrl}/id${pathSuffix}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

  useEffect(() => {
    // 1. Title
    const formattedTitle = title ? (title.includes('Axeonsoft') ? title : `${title} | Axeonsoft`) : 'Axeonsoft - Digital Solutions Partner for Growing Businesses';
    document.title = formattedTitle;

    // 2. Set HTML lang attribute
    document.documentElement.lang = lang;

    // Helper to create or update meta tag
    const setMeta = (nameAttr, nameVal, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${nameAttr}="${nameVal}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(nameAttr, nameVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Helper to create or update link tag
    const setLink = (rel, href, hreflang = null) => {
      if (!href) return;
      const selector = hreflang 
        ? `link[rel="${rel}"][hreflang="${hreflang}"]` 
        : `link[rel="${rel}"]:not([hreflang])`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        if (hreflang) el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    // 3. Meta Tags
    setMeta('name', 'title', formattedTitle);
    setMeta('name', 'description', description);
    setMeta('name', 'keywords', keywords);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // 4. Canonical & Multi-Language Hreflang (Google Search Central compliant)
    setLink('canonical', fullCanonical);
    setLink('alternate', enUrl, 'en');
    setLink('alternate', idUrl, 'id');
    setLink('alternate', enUrl, 'x-default');

    // 5. Open Graph / Facebook
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:url', fullCanonical);
    setMeta('property', 'og:title', formattedTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', fullOgImage);
    setMeta('property', 'og:site_name', 'Axeonsoft');
    setMeta('property', 'og:locale', lang === 'id' ? 'id_ID' : 'en_US');
    setMeta('property', 'og:locale:alternate', lang === 'id' ? 'en_US' : 'id_ID');

    // 6. Twitter Card
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:url', fullCanonical);
    setMeta('name', 'twitter:title', formattedTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', fullOgImage);

    // 7. Inject JSON-LD Structured Data Schema
    let scriptEl = document.querySelector('script[type="application/ld+json"]#seo-schema');
    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.setAttribute('type', 'application/ld+json');
        scriptEl.setAttribute('id', 'seo-schema');
        document.head.appendChild(scriptEl);
      }
      const schemaWithLang = {
        ...schema,
        inLanguage: lang === 'id' ? 'id-ID' : 'en-US'
      };
      scriptEl.textContent = JSON.stringify(schemaWithLang);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, description, keywords, canonicalPath, fullCanonical, enUrl, idUrl, fullOgImage, ogType, schema, lang]);

  return null;
}
