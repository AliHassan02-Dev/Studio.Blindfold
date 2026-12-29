'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLayout } from '../context/LayoutContext';
import { websitesData } from '../data/websitesData';
import { startAtTop } from '../utils/scroll';
import ContactCta from './ContactCta';
import FooterSection from './FooterSection';
import PaintTitle from './PaintTitle';
import './WorkPages.css';

// Whole websites, cut by `npm run case-images`. A new project without one shows its thumbnail.
const PAGES = {
  'blue-oceans': 'blue-oceans-site',
  '9tofit': '9tofit-site',
  loopylamb: 'loopy-site',
  jessica: 'jessica-site',
  'merchandise-me': 'merchandise-me-site',
  mexsabor: 'mexsabor-site',
  'tonal-balance': 'tonal-balance-site',
};

// A website taped to the page. It scrolls from top to bottom under the pointer,
// and by itself on touch screens when it is in the middle of the screen.
const Site = ({ project }) => {
  const { setIsGalleryHovered } = useLayout();
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const [on, setOn] = useState(false);
  const page = PAGES[project.slug];

  useEffect(() => {
    const seer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); seer.disconnect(); } }, { rootMargin: '0px 0px -12% 0px' });
    seer.observe(ref.current);
    const middle = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), { rootMargin: '-45% 0px -45% 0px' });
    if (!window.matchMedia('(hover: hover)').matches) middle.observe(ref.current);
    return () => { seer.disconnect(); middle.disconnect(); setIsGalleryHovered?.(false); };
  }, [setIsGalleryHovered]);

  const point = (inside) => (event) => {
    if (event.pointerType !== 'mouse') return;
    setOn(inside);
    setIsGalleryHovered?.(inside);
  };

  return (
    <article ref={ref} className={`site ${seen ? 'is-seen' : ''} ${on ? 'is-on' : ''}`}>
      <Link href={`/project/${project.slug}`} className="site__link" onPointerEnter={point(true)} onPointerLeave={point(false)} onClick={() => setIsGalleryHovered?.(false)}>
        <span className="site__view">
          <img src={page ? `/assets/cases/${page}.webp` : project.thumbnail} alt={`${project.projectName} website`} loading="lazy" decoding="async" draggable={false} />
        </span>
        <img className="site__tape" src="/assets/real/chit.png" alt="" draggable={false} />
        <h2>{project.projectName}</h2>
      </Link>
      {project.websiteLink && <a className="site__visit" href={project.websiteLink} target="_blank" rel="noopener noreferrer">{new URL(project.websiteLink).hostname.replace('www.', '')}</a>}
    </article>
  );
};

const WebsitesPage = (props) => {
  const context = useLayout();
  const setLoaded = props.setLoaded ?? context.setLoaded;

  useEffect(() => {
    startAtTop();
    if (setLoaded) setLoaded(true);
  }, [setLoaded]);

  return (
    <div className="work-page">
      <PaintTitle as="h1" first="websites" last="gallery" />
      <div className="sites">
        {websitesData.map((project) => <Site key={project.slug} project={project} />)}
      </div>
      <ContactCta title="Want a website like these?" service="website" />
      <FooterSection />
    </div>
  );
};

export default WebsitesPage;
