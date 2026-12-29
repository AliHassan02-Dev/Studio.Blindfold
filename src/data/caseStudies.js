const image = (name) => `/assets/cases/${name}.webp`;

// The longer stories behind three projects, shown on /project/<slug> in place of the usual picture page.
// Only write what is confirmed. When a client sends a result or a quote, add them to that study and they
// appear by themselves:
//   result: 'What changed for the client, with a real number if there is one.',
//   quote: { text: 'Their words, with permission to publish.', name: 'Name, role' },
// Pictures are cut by `npm run case-images`.
export const caseStudies = {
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
