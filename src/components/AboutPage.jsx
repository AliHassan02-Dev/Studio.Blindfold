'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLayout } from '../context/LayoutContext';
import { bookCoversData } from '../data/bookCoversData';
import { brandingData } from '../data/brandingData';
import { caseStudies } from '../data/caseStudies';
import { videoAnimationsData } from '../data/videoAnimationsData';
import { websitesData } from '../data/websitesData';
import { videoPoster } from '../utils/media';
import { startAtTop } from '../utils/scroll';
import ContactCta from './ContactCta';
import FooterSection from './FooterSection';
import Intro from './Intro';
import PaintTitle from './PaintTitle';
import './AboutPage.css';
import './CaseStudy.css';

const clientReviews = [
  {
    name: 'Patricio Arias', rating: '4.7', service: 'Website and property services',
    workName: 'Amigos Maler', workImage: 'https://amigos-maler-latest.vercel.app/assets/home/why-amigos-project.webp',
    href: '/project/amigos-maler', quote: 'We are very satisfied with Faham’s way of working and look forward to continuing to work with him in the future.',
  },
  {
    name: 'Jess L. Jackson', rating: '5.0', service: 'Author website and book covers',
    workName: 'Author website and book covers', workImage: '/assets/small/jessica.webp',
    href: '/project/jessica', quote: 'My favorite person to partner with!',
  },
  {
    name: 'Tamira Samuel', rating: '5.0', service: 'Book cover design',
    workName: 'A Splash of Green & Blue', workImage: '/assets/small/a-splash-of-green-and-blue.webp',
    href: '/project/a-splash-of-green-and-blue', quote: 'Excellent graphic work once again!',
  },
  {
    name: 'Deb · The Loopy Lamb Crochet', rating: '5.0', service: 'Website design and development',
    workName: 'The Loopy Lamb', workImage: '/assets/small/loopylamb.webp',
    href: '/project/loopylamb', quote: 'Faham was wonderful to work with. He was always available and ready to perform whatever it is I needed. He made this seamless, professional, and exactly what I needed. I would hire him again in a heartbeat!',
  },
  {
    name: 'D. E. Snyder', rating: '5.0', service: 'Website development',
    workName: 'More website work', workImage: '/assets/small/9tofit.webp',
    href: '/work/websites', quote: 'Expert level in code. He took my vision and made it come to life with the site. Would recommend!',
  },
  {
    name: 'Jenny Kurz', rating: '5.0', service: 'Website design and development',
    workName: 'More website work', workImage: '/assets/small/loopylamb.webp',
    href: '/work/websites', quote: 'Faham created my website exactly the way I envisioned it – professional, fast, and with a great sense for both design and functionality. Communication was smooth and friendly throughout, and he responded quickly to all change requests. I’m really happy with the final result and can absolutely recommend him. Thank you for the great collaboration!',
  },
  {
    name: 'J. C. Murray II', rating: '5.0', service: 'Book cover design',
    workName: 'More book cover work', workImage: '/assets/small/dark-briar.webp',
    href: '/work/book-covers', quote: 'Working with Faham was an outstanding experience. As a complete neophyte, I was expertly guided through the entire process. His patience and skill led to a fantastic outcome, and the covers he designed are absolutely brilliant. I will definitely be working with him again on future projects.',
  },
];

const all = [...brandingData, ...websitesData, ...videoAnimationsData, ...bookCoversData];
const WALL = all.map((_, i) => all[(i * 37) % all.length]); // mixed; 37 reaches every project once
const pictureOf = (project) => (project.projectImage?.V1?.includes('/video/upload/') ? videoPoster(project, 360) : `/assets/small/${project.slug}.webp`);

// Every project in the portfolio. The ones under the pointer swell up and push the others aside.
const Wall = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return undefined;
    const wall = ref.current;
    const tiles = [...wall.querySelectorAll('.wall__tile')];
    let point = null;
    let frame = 0;
    let nearest = null;
    const swell = () => {
      frame = 0;
      const reach = tiles[0].offsetWidth * 1.15;
      let best = Infinity;
      let next = null;
      // offsetLeft and offsetTop ignore the swelling, so tiles never run away from the pointer
      const at = tiles.map((tile) => [tile.offsetLeft + tile.offsetWidth / 2 - point.x, tile.offsetTop + tile.offsetHeight / 2 - point.y]);
      tiles.forEach((tile, i) => {
        const [x, y] = at[i];
        const distance = Math.hypot(x, y);
        if (distance < best) { best = distance; next = tile; }
        const force = Math.exp(-((distance / reach) ** 2));
        const push = 0.55 * force;
        tile.style.transform = force > 0.01 ? `translate(${x * push}px, ${y * push}px) scale(${1 + 0.95 * force})` : '';
        tile.style.zIndex = Math.round(force * 100);
      });
      if (next === nearest) return;
      nearest?.classList.remove('is-near');
      next.classList.add('is-near');
      nearest = next;
    };
    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      const box = wall.getBoundingClientRect();
      point = { x: event.clientX - box.left, y: event.clientY - box.top };
      frame ||= requestAnimationFrame(swell);
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      nearest?.classList.remove('is-near');
      nearest = null;
      tiles.forEach((tile) => { tile.style.transform = ''; tile.style.zIndex = ''; });
    };
    wall.addEventListener('pointermove', move);
    wall.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      wall.removeEventListener('pointermove', move);
      wall.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className="wall" ref={ref}>
      {WALL.map((project) => (
        <Link key={project.slug} href={`/project/${project.slug}`} className="wall__tile" aria-label={project.projectName} draggable={false}>
          <img src={pictureOf(project)} alt="" loading="lazy" decoding="async" draggable={false} />
          <span aria-hidden="true">{project.projectName}</span>
        </Link>
      ))}
      <Link href="/contact" className="wall__yours" data-cta="about-wall">room for yours</Link>
    </div>
  );
};

const AboutPage = (props) => {
  const context = useLayout();
  const setLoaded = props.setLoaded ?? context.setLoaded;

  useEffect(() => {
    startAtTop();
    if (setLoaded) {
      setLoaded(true);
    }
  }, [setLoaded]);

  return (
    <div className="about-page">
      <Intro isPage />
      <section className="about-block">
        <PaintTitle first={`${all.length}`} last="projects" />
        <Wall />
      </section>
      <section className="about-block case">
        <PaintTitle first="selected" last="client work" />
        {Object.entries(caseStudies).map(([slug, { title, summary }]) => (
          <Link key={slug} href={`/project/${slug}`} className="case-next">
            <strong>{title.join(' ')}</strong>
            <em>{summary}</em>
          </Link>
        ))}
      </section>
      <section className="about-process" aria-labelledby="about-process-title">
        <p className="about-process__eyebrow">International creative partnership</p>
        <h2 id="about-process-title">Clear from the first conversation to handover.</h2>
        <p className="about-process__intro">We work with clients across time zones through written briefs, scheduled calls and regular reviews. Before a project begins, the proposal records what is included and how the work will move forward.</p>
        <ol className="about-process__steps">
          <li><span>01</span><h3>Understand the brief</h3><p>We discuss your audience, goals, references, budget range and deadline.</p></li>
          <li><span>02</span><h3>Agree on the scope</h3><p>Your proposal sets out deliverables, schedule, feedback rounds and payment terms before kickoff.</p></li>
          <li><span>03</span><h3>Make and review</h3><p>We share work at the agreed checkpoints and collect feedback against the brief.</p></li>
          <li><span>04</span><h3>Deliver and hand over</h3><p>We provide the agreed final files, access and handover notes for the project.</p></li>
        </ol>
        <p className="about-process__contact">Working with businesses, authors, publishers and agencies worldwide. <Link href="/contact">Tell us about your project →</Link></p>
      </section>
      <section className="client-reviews" aria-labelledby="client-reviews-title">
        <p className="client-reviews__eyebrow">Client feedback</p>
        <h2 id="client-reviews-title">What clients say about working with us.</h2>
        <div className="client-reviews__grid">
          {clientReviews.map((review) => <article className="client-review" key={review.name}>
            <div className="client-review__body">
              <div className="client-review__rating"><span className="client-review__stars" aria-label={`${review.rating} out of 5 stars`}>★★★★★</span><span>{review.rating} / 5</span></div>
              <blockquote>“{review.quote}”</blockquote>
              <footer><strong>{review.name}</strong><span>{review.service}</span></footer>
            </div>
            <Link href={review.href} className="client-review__work" aria-label={`View ${review.workName}`}>
              <img src={review.workImage} alt={`${review.workName} project preview`} />
              <span><small>{review.href.startsWith('/project/') ? 'Client project' : 'More work in this service'}</small><strong>{review.workName}</strong><em>{review.href.startsWith('/project/') ? 'View project ↗' : 'Explore work ↗'}</em></span>
            </Link>
          </article>)}
        </div>
      </section>
      <ContactCta title="Want to work with us?" />
      <FooterSection />
    </div>
  );
};

export default AboutPage;
