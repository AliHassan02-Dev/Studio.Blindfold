/**
 * useSEOMeta — lightweight hook that sets document.title and
 * the <meta name="description"> tag dynamically for each page.
 * Used on every sub-route so Google indexes unique, keyword-rich
 * meta for each page instead of the homepage defaults.
 */
import { useEffect } from 'react';

const useSEOMeta = ({ title, description, canonical }) => {
  useEffect(() => {
    // — Title
    if (title) document.title = title;

    // — Description
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    if (description) descTag.setAttribute('content', description);

    // — Canonical
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    if (canonical) canonicalTag.setAttribute('href', canonical);

    // — OG title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && title) ogTitle.setAttribute('content', title);

    // — OG description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) ogDesc.setAttribute('content', description);

    // — OG url
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl && canonical) ogUrl.setAttribute('content', canonical);

    // — Twitter title
    let twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle && title) twTitle.setAttribute('content', title);

    // — Twitter description
    let twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc && description) twDesc.setAttribute('content', description);

    // Restore homepage values on unmount
    const originalTitle = 'Studio Blindfold | Brand Identity, Web & App Development Agency — Silicon Valley, NYC, LA';
    const originalDesc = 'Studio Blindfold is a premium creative agency specializing in brand identity design, logo design, custom web development, mobile app development, and book cover design. Serving startups and tech companies across Silicon Valley, New York, Los Angeles, California, and Canada.';
    const originalCanonical = 'https://studio-blindfold.com/';

    return () => {
      document.title = originalTitle;
      if (descTag) descTag.setAttribute('content', originalDesc);
      if (canonicalTag) canonicalTag.setAttribute('href', originalCanonical);
      if (ogTitle) ogTitle.setAttribute('content', originalTitle);
      if (ogDesc) ogDesc.setAttribute('content', originalDesc);
      if (ogUrl) ogUrl.setAttribute('content', originalCanonical);
      if (twTitle) twTitle.setAttribute('content', originalTitle);
      if (twDesc) twDesc.setAttribute('content', originalDesc);
    };
  }, [title, description, canonical]);
};

export default useSEOMeta;
