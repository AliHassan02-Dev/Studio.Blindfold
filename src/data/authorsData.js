// Content of the /authors page. Change the wording here.

export const COVER_WIDTHS = [120, 400, 800];
export const JACKET_WIDTHS = [800, 1600];

// Titles and names exactly as printed on the covers. The key is the project's slug.
export const AUTHOR_COVERS = {
  'animus-triology': { title: 'Animus Trilogy', author: 'Henricus Verdasca' },
  'lover-girl': { title: 'Lover Girl', author: 'Nyla Nick Nykea' },
  'the-acacia-heist': { title: 'The Acacia Heist', author: 'Mohamad Alnoor' },
  'you-brought-the-sunshine': { title: 'You Brought the Sunshine', author: 'Okimma McLendon' },
  'human-edge-in-the-ai': { title: 'The Human Edge in AI', author: 'Amahl Williams' },
  'patch-notes': { title: 'Patch Notes', author: 'C.J. Voidwright' },
  'coded-conscience': { title: 'Coded Conscience', author: 'Amahl Williams' },
  'adventorous-of-luna-and-friends': { title: 'Adventures of Luna and Friends', author: 'Ede Consuegra' },
  'glen-and-henly': { title: 'Glen and Henley Build Something Cool', author: 'Webster Brown' },
  'the-extraordinary-escape': { title: 'The Extraordinary Escape', author: 'Jonah B. Fugo' },
  'a-splash-of-green-and-blue': { title: 'A Splash of Green & Blue', author: 'Lulu Ray' },
  'edge-of-reality': { title: 'Edge of Reality', author: 'M. J. Campbell' },
  'dark-briar': { title: 'Dark Briar', author: 'Brian Pigg' },
  'docile-tragedy': { title: 'Docile Tragedy', author: 'Luis Elias' },
  'a-cold-journey-home': { title: 'A Cold Journey Home', author: 'Brian Pigg' },
  'echoes-of-imagination': { title: 'Echoes of Imagination', author: 'Jose R. Lopez Sr.' },
  'the-epic-of-gilgamesh': { title: 'The Epic of Gilgamesh', author: 'Larry Beard' },
  'secondhand-sunset': { title: 'Secondhand Sunset' },
  'the-heirs-of-sarah': { title: 'The Heirs of Sarah', author: 'Jess L. Jackson' },
  'the-devine-aligned-agent': { title: 'The Divine Aligned Agent', author: 'Lou Rodriguez' },
  'remember-who-you-are': { title: 'Remember Who You Are', author: 'Sonya Achara' },
  'addiction-or-spiritual-warfare': { title: 'Addiction or Spiritual Warfare?', author: 'Okimma McLendon' },
};

// The small covers at the top of the page.
export const HERO_COVERS = [
  'animus-triology',
  'lover-girl',
  'the-acacia-heist',
  'human-edge-in-the-ai',
  'you-brought-the-sunshine',
  'patch-notes',
  'coded-conscience',
  'adventorous-of-luna-and-friends',
];

export const COVER_GROUPS = [
  {
    name: 'Children’s books',
    covers: ['glen-and-henly', 'the-extraordinary-escape', 'a-splash-of-green-and-blue', 'adventorous-of-luna-and-friends'],
  },
  {
    name: 'Thrillers, horror and sci-fi',
    covers: ['edge-of-reality', 'dark-briar', 'a-cold-journey-home', 'docile-tragedy'],
  },
  {
    name: 'Fantasy and myth',
    covers: ['echoes-of-imagination', 'the-epic-of-gilgamesh', 'secondhand-sunset', 'the-heirs-of-sarah'],
  },
  {
    name: 'Business, faith and true stories',
    covers: ['human-edge-in-the-ai', 'the-devine-aligned-agent', 'remember-who-you-are', 'addiction-or-spiritual-warfare'],
  },
];

export const JACKET = { slug: 'lover-girl' };

// `frame` picks the still shown on the page: "so_50p" = halfway through the trailer.
export const TRAILERS = [
  { slug: 'zombie-run', title: 'Zombie Run', seconds: 32, frame: 'so_50p' },
  { slug: 'shoe-cookie', title: 'Shoe Cookie', seconds: 45, frame: 'so_50p' },
  { slug: 'dangerous-playthings', title: 'Dangerous Playthings', seconds: 45, frame: 'so_50p' },
  { slug: 'decaying-souls-and-mind-song', title: 'Decaying Souls and Mind-Songs', seconds: 26, frame: 'so_50p' },
  { slug: 'the-violated-visitants', title: 'The Violated Visitants', seconds: 36, frame: 'so_50p' },
];

export const STEPS = [
  {
    title: 'Tell us about the book',
    text: 'The title, the genre, a short summary and any covers you like.',
  },
  {
    title: 'Get a quote',
    text: 'We review the project brief and follow up with a quote or questions to clarify the scope.',
  },
  {
    title: 'See the design',
    text: 'We show you the cover or the trailer, and you tell us what to change.',
  },
  {
    title: 'Get your files',
    text: 'You approve it and we send you the finished artwork or video.',
  },
];

export const QUESTIONS = [
  {
    question: 'What do you need from me to start?',
    answer:
      'The title, your author name, the genre, a short summary and your deadline. For a printed book we also need its size and page count, because the number of pages sets the width of the spine.',
  },
  {
    question: 'Can you make both the cover and the trailer?',
    answer: 'Yes. Choose “More than one of these” in the form and we’ll quote for both together.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'We quote for each book, because a children’s cover, a full print jacket and a trailer are different amounts of work. Pick a budget range in the form if you have one in mind.',
  },
  {
    question: 'Do you work with authors in other countries?',
    answer: 'Yes. We work with authors worldwide and coordinate projects through email and scheduled calls.',
  },
  {
    question: 'Can you design covers for Amazon KDP and IngramSpark?',
    answer: 'Yes. We can prepare cover artwork to the selected platform’s specifications once you confirm trim size, page count, paper type and cover format.',
  },
  {
    question: 'Do you offer interior layouts as well?',
    answer: 'Yes. Share your manuscript and publishing specifications for a separate interior design and formatting quote.',
  },
];
