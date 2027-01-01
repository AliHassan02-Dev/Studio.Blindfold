const image = (name) => `/assets/cases/${name}.webp`;

// The longer stories behind three projects, shown on /project/<slug> in place of the usual picture page.
// Only write what is confirmed. When a client sends a result or a quote, add them to that study and they
// appear by themselves:
//   result: 'What changed for the client, with a real number if there is one.',
//   quote: { text: 'Their words, with permission to publish.', name: 'Name, role' },
// Pictures are cut by `npm run case-images`.
export const caseStudies = {
  '9tofit': {
    title: ['9toFit', 'Coaching'],
    summary: 'A custom coaching experience connecting a performance scan with an online platform.',
    facts: [
      ['Client', '9toFit Coaching'],
      ['What we made', 'Custom website and web application experience'],
    ],
    blocks: [
      { type: 'wide', image: '/assets/optimized/projects/websites/after/9tofit-after-2000.webp', width: 2000, height: 13208, alt: 'Full-page 9toFit Coaching website showing its performance scan, coaching platform and membership information' },
      {
        type: 'text',
        title: 'from first impression to coaching flow',
        text: [
          'The project was a custom web experience for a coaching business. The site needed to introduce its approach, explain the coaching offer and give visitors a clear next step.',
          'The page moves from the opening message into the performance scan, coaching platform, membership options and common questions. The long-form layout gives each part of the offer room while keeping the main calls to action visible along the journey.',
        ],
      },
      {
        type: 'text',
        title: 'one system, several decisions',
        text: [
          'The design uses a dark canvas, bright orange accents and clear comparison sections to help visitors move through a detailed offer. The scan and membership sections are presented as steps in the client’s own coaching model.',
          'No independent analytics or business results were provided for this project, so this case study focuses on the delivered website experience rather than claiming a conversion or performance lift.',
        ],
      },
    ],
  },
  jessica: {
    title: ['Jess L.', 'Jackson'],
    summary: 'An author website and covers for two novels.',
    facts: [
      ['Client', 'Jess L. Jackson, novelist'],
      ['What we made', 'Author website and two book covers'],
    ],
    blocks: [
      { type: 'site', image: image('jessica-site'), width: 1400, height: 3836, paper: '#ded7ca', alt: 'The Jess L. Jackson website from top to bottom' },
      {
        type: 'text',
        title: 'meet the author first',
        text: [
          'The site opens on black, with the author’s name and a handwritten signature: “call me jess”. Below it, taped photographs, a paper clip and a white rose are arranged like a page from a scrapbook, so visitors meet the author before the books.',
          'The novels sit in a revolving display with a button to buy them. There is an audiobook section too, and a newsletter sign-up, so a reader who isn’t ready to buy can still stay in touch.',
        ],
      },
      { type: 'photos', photos: [{ image: image('jessica-photos'), width: 1200, height: 1189, alt: 'Taped photographs of the author with a paper clip and a white rose' }] },
      {
        type: 'covers',
        title: 'five covers, two books',
        text: 'We designed three covers for Amidst Dreams and two for The Heirs of Sarah. One of each was published. Try them all.',
        books: [
          { name: 'Amidst Dreams', slug: 'amidst-dreams', versions: [image('amidst-dreams-1'), image('amidst-dreams-2'), image('amidst-dreams-3')] },
          { name: 'The Heirs of Sarah', slug: 'the-heirs-of-sarah', versions: [image('heirs-of-sarah-1'), image('heirs-of-sarah-2')] },
        ],
      },
    ],
  },
  loopylamb: {
    title: ['The Loopy', 'Lamb'],
    summary: 'An online shop that looks as handmade as the crochet it sells.',
    facts: [
      ['Client', 'The Loopy Lamb Crochet, Texas'],
      ['What we made', 'Online shop, design and build'],
    ],
    blocks: [
      { type: 'site', image: image('loopy-site'), width: 1366, height: 3500, paper: '#43cbb0', alt: 'The Loopy Lamb online shop from top to bottom' },
      {
        type: 'text',
        title: 'handmade, like the goods',
        text: [
          'The shop sells handmade crochet gifts, so it looks handmade too. A crocheting sheep sits at the center of the first screen, with cream, teal, pink and purple around it and hand-drawn lettering for the name.',
          'The maker appears on the first screen as well, so shoppers can see who they are buying from.',
        ],
      },
      {
        type: 'photos',
        photos: [
          { image: image('loopy-sheep'), width: 1000, height: 595, alt: 'The Loopy Lamb name with a crocheting sheep' },
          { image: image('loopy-maker'), width: 800, height: 800, alt: 'The maker on the first screen of the shop' },
          { image: image('loopy-hats'), width: 800, height: 680, alt: 'A crocheted hat and a plant hanger from the collection' },
        ],
      },
      {
        type: 'text',
        title: 'a working shop behind it',
        text: ['Behind the sheep is a shop with a cart, a blog, a returns policy and a contact form for questions and custom orders.'],
      },
    ],
  },
  'merchandise-me': {
    title: ['Merchandise', 'Me'],
    summary: 'A playful storefront concept for custom plush toys, character merchandise and small collectible goods.',
    facts: [
      ['Client', 'Merchandise-me'],
      ['What we made', 'E-commerce website design concept and UI mockups'],
    ],
    blocks: [
      { type: 'site', image: image('merchandise-me-site'), width: 1000, height: 3333, paper: '#f5f5f5', alt: 'Full-page Merchandise-me storefront design featuring custom plush toys, product cards, a cart section and social content' },
      {
        type: 'text',
        title: 'a store built around the characters',
        text: [
          'The brief called for a home for custom plush toys and playful merchandise. The opening screen puts a strawberry plush front and center, then introduces the plushie range and other collectible products as visitors move down the page.',
          'Bright blue, oversized display type and rounded product cards give the concept an energetic voice. Product imagery stays prominent so visitors can quickly see the toys and imagine the range.',
        ],
      },
      {
        type: 'text',
        title: 'from discovery to the cart',
        text: [
          'The mockup carries the same visual language through product browsing, featured items, a cart prompt and a social feed section. That gives the concept a clear shopping journey while leaving room for the characters and merchandise to do the talking.',
          'This is a website design concept with UI mockups. The portfolio does not include a live build or verified sales results, so this page describes the design work only.',
        ],
      },
    ],
  },
  'amigos-maler': {
    title: ['Amigos', 'Maler'],
    summary: 'A service and property platform that helps homeowners and property professionals find the right next step.',
    quote: {
      text: 'We are very satisfied with Faham’s way of working and look forward to continuing to work with him in the future.',
      name: 'Patricio Arias',
    },
    facts: [
      ['Client', 'Amigos Maler GmbH'],
      ['What we made', 'Website, service journeys, property care plans and project enquiry flows'],
    ],
    blocks: [
      {
        type: 'text',
        title: 'one place for different property needs',
        text: [
          'Amigos Maler needed to explain painting and renovation services to several audiences, from homeowners to property managers and investors. The site gives those visitors clear routes into relevant services, project examples and ways to make an enquiry.',
          'The wider experience also introduces Amigos Immo and recurring property care plans, connecting project work with longer-term property needs.',
        ],
      },
      {
        type: 'panels',
        panels: [
          { image: 'https://amigos-maler-latest.vercel.app/assets/home/solutions-homeowners.webp', color: '#e8e6df', alt: 'Homeowner service section image from the Amigos Maler website' },
          { image: 'https://amigos-maler-latest.vercel.app/assets/home/solutions-property-management.webp', color: '#dce0e1', alt: 'Property management service section image from the Amigos Maler website' },
          { image: 'https://amigos-maler-latest.vercel.app/assets/home/why-amigos-project.webp', color: '#d4d7d3', alt: 'Amigos Maler project vehicle outside a completed building' },
        ],
      },
      {
        type: 'text',
        title: 'from service discovery to a quote',
        text: [
          'The site brings service pages, project examples, a property visualizer and quote options together. The estimate experience supports a quick first estimate as well as a more detailed project brief, so visitors can start with the level of detail they have.',
          'The work is presented as a digital experience and enquiry system. No verified analytics or sales outcomes were supplied, so this case study makes no conversion or revenue claims.',
        ],
      },
    ],
  },
  mexsabor: {
    title: ['Mex', 'Sabor'],
    summary: 'A lively restaurant website that puts the menu, catering and visit details within easy reach.',
    facts: [
      ['Client', 'MexSabor'],
      ['What we made', 'Restaurant website design and development'],
    ],
    blocks: [
      { type: 'site', image: image('mexsabor-site'), width: 1000, height: 2379, paper: '#fff0c6', alt: 'Full-page MexSabor restaurant website showing its food-focused home page, menu navigation, catering and location sections' },
      {
        type: 'text',
        title: 'make the next step easy to find',
        text: [
          'The restaurant needed a web presence that could introduce its Mexican food and help visitors find the information they need before a visit. The top navigation gives direct access to the menu, party platters, catering, location and gallery.',
          'The page uses warm cream backgrounds, turquoise sections and bright pink accents to create an energetic identity. Large, direct headlines and repeated menu calls-to-action keep the food offer at the center of the experience.',
        ],
      },
      {
        type: 'text',
        title: 'menu first, with room to grow',
        text: [
          'The design also makes room for the restaurant story, updates and customer feedback. In the portfolio capture, the takeout area is marked “Coming Soon,” so this case study describes the menu and information experience without claiming a completed online ordering system.',
        ],
      },
    ],
  },
  'zetara-finance-branding': {
    title: ['Zetara', 'Finance'],
    summary: 'A new identity for a small-business lender.',
    facts: [
      ['Client', 'Zetara Finance, small-business lending'],
      ['What we made', 'Logo, colors and stationery'],
    ],
    blocks: [
      { type: 'wide', image: image('zetara-stationery'), width: 1800, height: 1125, alt: 'Zetara Finance cards, notebook and pen in navy and yellow' },
      {
        type: 'text',
        title: 'less sports drink, more lender',
        text: [
          'Zetara lends to small businesses, but its old logo used pixelated, sporty lettering that looked closer to a sports drink than to a company you would borrow money from.',
          'We redrew the Z symbol with accurate proportions and replaced the lettering with a clean, modern typeface. The symbol also works alone, for example on a business card.',
        ],
      },
      {
        type: 'panels',
        panels: [
          { image: image('zetara-white'), color: '#ffffff', alt: 'The Zetara Finance logo on white' },
          { image: image('zetara-blue'), color: '#0e61d7', alt: 'The Zetara Finance logo on blue' },
          { image: image('zetara-yellow'), color: '#fcbd04', alt: 'A Zetara Finance notebook on yellow' },
        ],
      },
      {
        type: 'text',
        title: 'navy, yellow, blue',
        text: ['Deep navy carries the brand. Yellow gives it energy, and a lighter blue supports both. We applied them to cards, a notebook and a pen.'],
      },
    ],
  },
};

const order = Object.keys(caseStudies);

export const nextCaseStudy = (slug) => {
  const next = order[(order.indexOf(slug) + 1) % order.length];
  return { slug: next, name: caseStudies[next].title.join(' '), summary: caseStudies[next].summary };
};
