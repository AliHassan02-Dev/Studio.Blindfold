'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLayout } from '../context/LayoutContext';
import { serviceKeyForProject } from '../utils/contact';
import { startAtTop } from '../utils/scroll';
import ContactCta from './ContactCta';
import FooterSection from './FooterSection';
import PaintTitle from './PaintTitle';
import './CaseStudy.css';

// True once the element has come into view
const useSeen = (margin = '0px 0px -15% 0px') => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      watcher.disconnect();
    }, { rootMargin: margin });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [margin]);
  return [ref, seen];
};

// The client's whole website in a frame. Scrolling the page scrolls the website.
const SiteStage = ({ image, width, height, alt, paper }) => {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    let frame = 0;
    const place = () => {
      frame = 0;
      const box = stage.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
      stage.style.setProperty('--progress', progress.toFixed(4));
    };
    const ask = () => { frame ||= requestAnimationFrame(place); };
    const lean = (event) => {
      if (event.pointerType !== 'mouse') return;
      stage.style.setProperty('--lean-x', (event.clientX / window.innerWidth - 0.5).toFixed(3));
      stage.style.setProperty('--lean-y', (event.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    place();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    stage.addEventListener('pointermove', lean);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      stage.removeEventListener('pointermove', lean);
    };
  }, []);

  return (
    <section className="case-site" ref={stageRef} style={{ '--paper': paper, '--ratio': (height / width).toFixed(4) }}>
      <div className="case-site__hold">
        <div className="case-site__frame">
          <img src={image} width={width} height={height} alt={alt} draggable={false} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
};

const TextBlock = ({ title, text }) => (
  <section className="case-text">
    <h2>{title}</h2>
    <div>{text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
  </section>
);

// A picture that waits under violet paint until it is on screen
const Wide = ({ image, width, height, alt }) => {
  const [ref, seen] = useSeen();
  return (
    <figure ref={ref} className={`case-wide ${seen ? 'is-seen' : ''}`}>
      <img src={image} width={width} height={height} alt={alt} fetchPriority="high" />
      <span className="case-paint" />
    </figure>
  );
};

// Photographs taped to the page. They straighten up when the pointer is on them.
const Photos = ({ photos }) => {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className={`case-photos case-photos--${photos.length} ${seen ? 'is-seen' : ''}`}>
      {photos.map(({ image, width, height, alt }) => (
        <figure key={image}>
          <img src={image} width={width} height={height} alt={alt} loading="lazy" />
          <img className="case-photos__tape" src="/assets/real/chit.png" alt="" loading="lazy" />
        </figure>
      ))}
    </div>
  );
};

const Panels = ({ panels }) => (
  <div className="case-panels">
    {panels.map(({ image, color, alt }) => (
      <figure key={image} style={{ backgroundColor: color }}>
        <img src={image} alt={alt} loading="lazy" />
      </figure>
    ))}
  </div>
);

// One book with all its covers. Picking a cover paints it over the last one.
const Book = ({ name, slug, versions }) => {
  const [{ now, last }, setPick] = useState({ now: 0, last: null });
  return (
    <div className="case-book">
      <div className="case-book__cover">
        {last !== null && <img src={versions[last]} alt="" />}
        <img key={now} className={last === null ? '' : 'is-new'} src={versions[now]} alt={`${name}, ${now === 0 ? 'published cover' : 'unused cover'}`} loading="lazy" />
        {last !== null && <span key={`paint-${now}`} className="case-book__paint" />}
      </div>
      <div className="case-book__side">
        <h3><Link href={`/project/${slug}`}>{name}</Link></h3>
        <p aria-live="polite">{now === 0 ? 'Published cover' : 'Unused cover'}</p>
        <div className="case-book__versions" role="group" aria-label={`Covers for ${name}`}>
          {versions.map((version, i) => (
            <button key={version} type="button" aria-pressed={i === now} aria-label={i === 0 ? 'Published cover' : `Unused cover ${i}`} onClick={() => { if (i !== now) setPick({ now: i, last: now }); }}>
              <img src={version} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Covers = ({ title, text, books }) => (
  <section className="case-covers">
    <div className="case-text">
      <h2>{title}</h2>
      <div><p>{text}</p></div>
    </div>
    <div className="case-covers__books">
      {books.map((book) => <Book key={book.slug} {...book} />)}
    </div>
  </section>
);

const BLOCKS = { site: SiteStage, text: TextBlock, wide: Wide, photos: Photos, panels: Panels, covers: Covers };

const CaseStudy = ({ project, study, next }) => {
  const { setLoaded, setActiveGalleryItem } = useLayout();
  const { title, summary, facts, blocks, result, quote } = study;

  useEffect(() => {
    startAtTop();
    setLoaded?.(true);
    setActiveGalleryItem?.(null);
  }, [setLoaded, setActiveGalleryItem]);

  return (
    <>
      <article className="case">
        <header className="case-head">
          <PaintTitle as="h1" first={title[0]} last={title[1]} />
          <p className="case-head__summary">{summary}</p>
          <dl className="case-head__facts">
            {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
            {project.websiteLink && (
              <div>
                <dt>Live site</dt>
                <dd><a href={project.websiteLink} target="_blank" rel="noopener noreferrer">{new URL(project.websiteLink).hostname.replace('www.', '')}</a></dd>
              </div>
            )}
          </dl>
        </header>

        {blocks.map(({ type, ...block }, i) => {
          const Block = BLOCKS[type];
          return <Block key={i} {...block} />;
        })}

        {result && <TextBlock title="what changed" text={[result]} />}
        {quote && (
          <blockquote className="case-quote">
            <p>“{quote.text}”</p>
            <footer>{quote.name}</footer>
          </blockquote>
        )}

        <Link href={`/project/${next.slug}`} className="case-next">
          <span>Next story</span>
          <strong>{next.name}</strong>
          <em>{next.summary}</em>
        </Link>
      </article>
      <ContactCta title="Want something like this?" service={serviceKeyForProject(project.service)} projectName={project.projectName} />
      <FooterSection />
    </>
  );
};

export default CaseStudy;
