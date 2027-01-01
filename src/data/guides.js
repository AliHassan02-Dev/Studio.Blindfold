// Buyer guides written for the studio's actual service areas. No fabricated prices or outcomes.
export const guides = [
  {
    slug: 'how-to-brief-a-book-cover-designer',
    audience: 'Authors & publishers', title: 'How to brief a book cover designer',
    description: 'Prepare a useful brief for your ebook or print cover, compare quotes, and know which files to ask for before publication.',
    service: 'book-cover', related: '/authors', project: 'jessica',
    intro: 'A beautiful cover is not enough if it attracts the wrong readers or cannot be used for your print edition. Start with the reader, the genre and the publishing requirements rather than a reference image alone.',
    sections: [
      ['Define the reader and the promise', 'Describe your genre, intended audience, the central tension and the emotion you want the cover to communicate. Share a short synopsis and three comparable titles, explaining what works about each rather than asking for a copy.'],
      ['Choose the formats before requesting quotes', 'An ebook front cover and a paperback full wrap are different deliverables. For print, confirm the publishing platform, trim size, final page count, paper choice, binding and the current cover template. Recheck these details after the interior is finalized.'],
      ['Decide how the artwork should be created', 'Tell the designer whether you need original illustration, licensed photography, a typographic treatment or a particular production method. If you require human-made artwork without generative AI, say that in the brief and ask how the designer documents their process.'],
      ['Compare the scope, not just the price', 'Ask how many initial directions and review rounds are included, whether changes to the spine after a page-count adjustment cost extra, what rights are granted and whether editable source files are included. A quote for a front-only design is not directly comparable with one that includes a full jacket.'],
      ['Check the finished artwork', 'Review a small thumbnail and the full-size cover. Look for legibility, contrast, a clear visual hierarchy, consistency with the genre and accurate title and author spelling. Use the current template for your chosen print platform and inspect a physical proof when possible.'],
      ['What to send when requesting a quote', 'Send the title, author name, genre, synopsis, references, required formats, deadline and budget range. For print, add the platform and current specifications. Mention a trailer, interior or author website if you want a combined scope.'],
    ],
  },
  {
    slug: 'website-redesign-checklist',
    audience: 'Businesses', title: 'Website redesign checklist for small businesses',
    description: 'Plan a business website redesign around audience, enquiries, content, technical requirements, and a reliable handover.',
    service: 'website', related: '/services/web-design', project: 'loopylamb',
    intro: 'Before changing a website’s appearance, determine what the new website must accomplish. A redesign should make your offer easier to understand and your customers’ next step easier to take.',
    sections: [
      ['Start with the customer action', 'Choose the primary goal for each important page: a quote request, appointment, product purchase or another meaningful action. Identify the audience and what they need to know before taking that step. Avoid sending every visitor through the same generic journey.'],
      ['Audit what already works', 'List current URLs, useful landing pages, search traffic, contact submissions and the content customers ask about. Preserve useful pages and relevant links where possible. Plan redirects for any addresses that change instead of sending visitors to a missing page.'],
      ['Write a practical scope', 'List the pages, functionality, content responsibilities, integrations and examples. For an online shop, include product variants, shipping, payment, returns and the management workflow. For a service business, describe how enquiries should reach your team.'],
      ['Compare proposals on the same basis', 'Ask whether design, development, content entry, accessibility, responsive testing, analytics and post-launch support are included. Clarify the ownership of code, domain, hosting and third-party accounts. Request a clear handover process.'],
      ['Test before going live', 'Use a staging build to test navigation, forms, mobile layouts, links, payment sandbox flows where applicable, loading performance and search metadata. Keep a backup and a rollback plan. Confirm that test enquiries arrive without disturbing real customers.'],
      ['Measure after launch', 'Track qualified enquiries and sales alongside sessions. Review landing pages and acquisition channels. Record the baseline and review performance using comparable periods rather than judging the redesign on appearance alone.'],
    ],
  },
  {
    slug: 'white-label-creative-partner-checklist',
    audience: 'Agencies', title: 'How to choose a white-label creative partner',
    description: 'An agency checklist for evaluating outside creative and development teams, from quality standards and confidentiality to handover.',
    service: 'multiple', related: '/services/white-label', project: 'zetara-finance-branding',
    intro: 'A white-label partner should make it easier for an agency to meet its commitments. Evaluate the working relationship as carefully as the portfolio.',
    sections: [
      ['Define the work you need covered', 'Decide whether you need overflow production, specialist development, ongoing design or a complete project team. Share your expected volume, approval process, formats and timeline.'],
      ['Review relevant examples', 'Look for work that matches your requirements rather than impressive visuals alone. A branding partner should understand asset systems and practical applications; a development partner should explain functional scope and handover. Ask who will actually perform the work.'],
      ['Set communication and review rules', 'Agree on overlap hours, the main point of contact, review cadence and how feedback is consolidated. Decide who communicates with the end client and who approves changes. For a test project, choose one bounded deliverable with clear acceptance criteria.'],
      ['Agree on confidentiality and ownership', 'Document attribution, intellectual property, nondisclosure, client contact boundaries, file access and any licensing requirements appropriate to the engagement. Make sure both parties understand whether work may be shown in portfolios.'],
      ['Establish change control', 'Clarify what is included, how scope changes are priced and how revision rounds work. Establish handover responsibilities, source file organization, technical documentation and what happens if the timeline changes.'],
      ['Start with a specific brief', 'Send the project type, deliverable list, brand references, audience, technical requirements and expected review dates. If you need monthly support, explain the recurring workload rather than committing to an undefined volume of work.'],
    ],
  },
];
export const guidePath = (slug) => '/guides/' + slug;
