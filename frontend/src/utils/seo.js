export const DEFAULT_SEO = {
  siteName: 'ACC Academy',
  title: 'ACC Academy – Học viện Đào tạo Kỹ năng AI, Chuyên môn & Kỹ năng mềm',
  description:
    'Nâng tầm năng lực với các khóa học AI, Kỹ năng Chuyên môn & Kỹ năng Mềm đỉnh cao tại ACC Academy – Đã đào tạo cho 17,000+ học viên và 70+ doanh nghiệp hàng đầu.',
  image: '/images/logo3.png',
  baseUrl: 'https://acc-edu.vn'
};

/**
 * Strip HTML tags and truncate text cleanly for meta descriptions.
 */
export function buildMetaDescription(rawText, maxLength = 160) {
  if (!rawText || typeof rawText !== 'string') return DEFAULT_SEO.description;
  const plain = rawText
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!plain) return DEFAULT_SEO.description;
  if (plain.length <= maxLength) return plain;
  return plain.slice(0, maxLength - 3).trimEnd() + '...';
}

function setMetaTag(attrName, attrValue, content) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!content) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(url) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!url) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(data) {
  if (typeof document === 'undefined') return;
  const scriptId = 'acc-seo-jsonld';
  let script = document.getElementById(scriptId);
  if (!data) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

/**
 * Update document title, meta description, canonical URL, Open Graph, robots and JSON-LD.
 */
export function updateSeoMeta({
  title,
  description,
  image,
  url,
  type = 'website',
  noindex = false,
  jsonLd = null
} = {}) {
  if (typeof document === 'undefined') return;

  const fullTitle = title
    ? (title.includes(DEFAULT_SEO.siteName) ? title : `${title} | ${DEFAULT_SEO.siteName}`)
    : DEFAULT_SEO.title;
  const finalDesc = buildMetaDescription(description || DEFAULT_SEO.description);

  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : DEFAULT_SEO.baseUrl;
  const cleanPath =
    typeof window !== 'undefined' && window.location?.pathname
      ? window.location.pathname
      : '/';
  const finalUrl = url || `${origin}${cleanPath}`;

  let finalImage = image || DEFAULT_SEO.image;
  if (finalImage.startsWith('/')) {
    finalImage = `${origin}${finalImage}`;
  }

  document.title = fullTitle;
  setMetaTag('name', 'description', finalDesc);
  setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

  setCanonicalLink(noindex ? '' : finalUrl);

  setMetaTag('property', 'og:type', type);
  setMetaTag('property', 'og:title', fullTitle);
  setMetaTag('property', 'og:description', finalDesc);
  setMetaTag('property', 'og:image', finalImage);
  setMetaTag('property', 'og:url', finalUrl);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', fullTitle);
  setMetaTag('name', 'twitter:description', finalDesc);
  setMetaTag('name', 'twitter:image', finalImage);

  setJsonLd(jsonLd);
}

export function getOrganizationSchema() {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : DEFAULT_SEO.baseUrl;
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'ACC Academy',
    url: origin,
    logo: `${origin}/images/logo3.png`,
    description: DEFAULT_SEO.description
  };
}
