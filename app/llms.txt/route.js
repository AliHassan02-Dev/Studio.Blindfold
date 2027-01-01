import { CONTACT_EMAIL } from '../../src/utils/contact';
import { guides, guidePath } from '../../src/data/guides';
import { SITE_URL } from '../../src/utils/seo';
import { servicePages, servicePath } from '../../src/data/servicePages';

export const dynamic = 'force-static';

// /llms.txt: a plain summary of the studio for AI assistants. It only repeats facts shown on the site.
export function GET() {
  const text = `# Studio Blindfold

> Studio Blindfold is an independent creative and digital studio led by Faham Hassan. It designs brand identities, websites and apps, video and animation, and books for businesses and authors worldwide.

Email: ${CONTACT_EMAIL}

## Services

${servicePages.map(s=>`- [${s.name}](${SITE_URL}${servicePath(s.slug)}): ${s.description}`).join('\n')}
- [For authors](${SITE_URL}/authors): Book covers, full print jackets and book trailers.

## Guides

${guides.map(g=>`- [${g.title}](${SITE_URL}${guidePath(g.slug)}): ${g.description}`).join('\n')}

## Selected work

- [9toFit Coaching](${SITE_URL}/project/9tofit): Custom website experience for a coaching business, including its performance scan and online coaching platform.
- [Blue Salon](${SITE_URL}/project/blue-salon-branding): Brand identity in Arabic and English for a luxury store in Qatar, from gift tags to shop windows.
- [The Loopy Lamb](${SITE_URL}/project/loopylamb): Online shop for a handmade crochet brand in Texas.
- [Zetara Finance](${SITE_URL}/project/zetara-finance-branding): New logo, colours and stationery for a small-business lender.
- [Jess L. Jackson](${SITE_URL}/project/jessica): Website for a novelist, plus covers for two of the novels.
- [MexSabor](${SITE_URL}/project/mexsabor): Restaurant website for the menu, catering, location and gallery.
- [Shoe Cookie](${SITE_URL}/project/shoe-cookie): A 45-second animated trailer for a book.

## Questions and answers

### What does Studio Blindfold do?

We design brand identities, websites and apps, video and animation, and books. You can hire us for one of these or for several together.

### Do you build websites as well as design them?

Yes. Our team covers creative direction, full-stack development and motion production.

### How much does a project cost?

We quote for each project, because a logo, a website and a video are different amounts of work. The form has budget ranges from under $500 to over $5,000, so pick the one that fits.

### How do I start?

Send us the contact form with what you want made, any examples you like and your deadline. We review the brief and follow up to discuss the scope.

### Do you work with international clients?

Yes. We work with businesses, agencies, authors and publishers worldwide, coordinating through email and scheduled calls.

## More

- [Service directory](${SITE_URL}/services)
- [About the studio](${SITE_URL}/about)
- [Start a project](${SITE_URL}/contact)
- [All pages](${SITE_URL}/sitemap.xml)
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
