# Studio Blindfold — Search and conversion implementation

This document describes the current local project. Deploying the build and verifying live provider data are separate steps.

## Current implementation

- Artwork-specific descriptions for the existing book covers and video projects.
- 16 service landing pages with unique descriptions, FAQs, deliverables, portfolio links and enquiry calls to action.
- A services directory with five productized starting offers and a form that preselects the chosen service and package.
- A permanent redirect from the duplicate `/services/white-label` URL to `/services/white-label-design-services`.
- Canonical metadata, Service / FAQPage / BreadcrumbList / OfferCatalog structured data, WebPage and VideoObject data, and linked studio/founder entities.
- Dynamic sitemap, `llms.txt`, crawler permissions and useful image/video labels.
- GA4 lead-event code, including `quote_form_start`, `contact_cta_click` and `generate_lead`. No form PII is sent as analytics event parameters.
- Client reviews with ratings and links to confirmed client work where matched; category examples are labeled as general service work.
- Contact and author copy no longer promises a 24–48-hour response. The AI-readable project summary no longer describes MexSabor as an ordering site or Zetara as website work.
- Existing animations, source assets, page transitions, gallery, contact form and project detail behavior remain part of the build.

## Local review

From the project root, run:

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Useful routes include `/services`, `/services/author-website-design`, `/services/book-cover-design`, `/services/woocommerce-development`, `/services/white-label-design-services`, `/about`, `/guides` and the project pages.

For a production build, run `npm run build` and then `npm run start`.

## Production checks still needed

- Verify the contact email and EmailJS destination. The current Gmail fallback remains until the branded inbox is created, authenticated and tested.
- In GA4 DebugView, verify the event sequence for a successful enquiry and check key-event settings for duplicate conversions. No live form was submitted as part of this local build.
- In Google Search Console, check queries, pages, countries, indexing, sitemap processing and Core Web Vitals; submit the sitemap if needed.
- Verify Bing Webmaster Tools and production crawler access.
- Review service and guide copy, links, media, mobile layouts and the contact journey on the deployed site.
- Add social profile references, client logos or external partner claims only after confirming the destination and permissions.
- Plan the CRM destination before building a lead dashboard; the current form sends email and does not store a pipeline.

Structured data, `llms.txt` and guide pages provide descriptive signals but do not guarantee search rankings, rich results or AI citations. Use actual Search Console, analytics and lead data to guide future expansion.
