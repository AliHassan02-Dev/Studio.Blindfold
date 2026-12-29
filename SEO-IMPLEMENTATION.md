# Studio Blindfold — Search visibility update

Based on the December 29, 2026 latest uploaded source. Existing source assets,
animations, GSAP, Lenis, page transitions, gallery and contact functionality
are preserved. The only visible changes to existing routes are updated portfolio
copy, two useful author FAQs and a Services link in the existing footer.

## Included
- 26 artwork-specific book-cover descriptions and 39 video descriptions based on
  existing titles, formats and the confirmed trailer durations in authorsData.js.
- Seven service landing pages and /services, with visible FAQs, selected portfolio
  examples, links, deliverables and enquiry CTAs, using the existing author-page
  typography/buttons and scoped layout CSS.
- Canonical metadata, Service/FAQPage/BreadcrumbList/OfferCatalog structured data,
  WebPage and VideoObject data, and linked founder/organization entity information.
- Dynamic sitemap, expanded llms.txt, explicit search crawler permissions,
  meaningful image/video labels.
- No third-party analytics replacement, deployment, new dependency or changes
  to training crawler permissions.

## Start locally
From the project root, run npm install (or npm ci) then npm run dev.
Open http://localhost:3000. For production testing: npm run build && npm run start.
Review /services, /services/branding, /services/web-design, /services/ecommerce,
 /services/animation, /services/app-development, /services/book-design,
 /services/white-label and the existing routes.

## Before deployment / external work
- Approve service descriptions and pricing/timing wording, agency partnership
  availability and claims. No invented testimonials, results or social links.
- Verify official social profile URLs before adding Organization.sameAs.
- Confirm actual video transcripts, publication dates, durations and captions;
  add uploadDate only when verified. VideoObject entries without uploadDate are
  descriptive schema, not necessarily eligible for Google video rich results.
- Confirm rights, project briefs, outcomes and testimonials before expanding
  case studies. Existing three case studies remain unchanged.
- Verify production robots.txt, sitemap, canonicals and all external media.
- Verify Google Search Console property, submit sitemap and inspect URLs.
- Verify Bing Webmaster Tools and monitor indexing / AI Performance if available.
- Measure production Core Web Vitals, real devices and contact conversions.
- Track actual organic leads and search impressions, not invented GEO scores.
- llms.txt and FAQ schema are informational; neither guarantees rankings,
  rich results or AI citations. No fake reviews, doorway pages or hidden text.
