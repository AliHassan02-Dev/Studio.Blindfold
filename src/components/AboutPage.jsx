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
        <PaintTitle first="three" last="stories" />
        {Object.entries(caseStudies).map(([slug, { title, summary }]) => (
          <Link key={slug} href={`/project/${slug}`} className="case-next">
            <strong>{title.join(' ')}</strong>
            <em>{summary}</em>
          </Link>
        ))}
      </section>
      <ContactCta title="Want to work with us?" />
      <FooterSection />
    </div>
  );
};

export default AboutPage;
