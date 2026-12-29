'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import { useLayout } from '../context/LayoutContext';
import { brandingData } from '../data/brandingData';
import { videoAnimationsData } from '../data/videoAnimationsData';
import { imageProps, videoClip, videoPoster } from '../utils/media';
import PaintTitle from './PaintTitle';

// Logos and brands run past in two columns. Everything here is work the rest of the homepage doesn't show.
const COLUMNS = [
  ['hex-digital-agency', 'copenhagen', 'kubik-trader', 'the-ghee-lady', 'la-boulangerie', 'navarro-law-firm', 'alphagoat'],
  ['charriatos', 'zetara-finance', 'cbd', 'blue-salon', 'thlevene', 'expert-it-solutions', 'vera-rose'],
].map((column) => column.map((slug) => brandingData.find((project) => project.slug === `${slug}-branding`)));

// Brand names as their own logos spell them
const NAMES = { 'charriatos-branding': 'Charritos', 'carribean-juice': 'Caribbean Ginger Bar' };
const nameOf = (project) => NAMES[project.slug] ?? project.projectName;

// `from` and `to` are the seconds that play here, `still` is the frame shown before that.
// The full video is on the project page.
const VIDEOS = [
  { slug: 'zombie-run', kind: 'Book trailer', from: 16, to: 23, still: 19 },
  { slug: 'carribean-juice', kind: 'Product video', from: 0.6, to: 7, still: 2 },
  { slug: 'dark-secrets-of-pyramids', kind: 'Cinematic trailer', from: 2, to: 9, still: 3 },
  { slug: 'the-turtles', kind: 'Children’s book', from: 8.5, to: 16, still: 15 },
  { slug: 'american-web-coders', kind: 'Explainer', from: 23, to: 29, still: 26 },
].map((video) => ({ ...video, project: videoAnimationsData.find((project) => project.slug === video.slug) }));

const PINNED = '(min-width: 700px) and (min-height: 520px) and (prefers-reduced-motion: no-preference)';
const SPEED = 1.6; // how far the row slides for every pixel scrolled
const DRIFT = 26; // how fast the columns run by themselves, in pixels a second

const VideoCard = ({ video, playing, hover }) => {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [seen, setSeen] = useState(false); // the paint has come off
  const [visible, setVisible] = useState(false);
  const [src, setSrc] = useState();

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.45);
      if (entry.intersectionRatio >= 0.3) setSeen(true);
    }, { threshold: [0, 0.3, 0.45] });
    watcher.observe(cardRef.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (visible && playing) {
      setSrc(videoClip(video.project, video.from, video.to, window.innerWidth < 700 ? 640 : 1280));
    }
  }, [visible, playing, video]);

  useEffect(() => {
    if (!src) return;
    if (visible && playing) videoRef.current.play().catch(() => {}); // refused in battery saver: the still stays up
    else videoRef.current.pause();
  }, [src, visible, playing]);

  return (
    <li className={`works__card ${seen ? 'is-seen' : ''}`} ref={cardRef}>
      <Link href={`/project/${video.slug}`} draggable={false} {...hover}>
        <span className="works__screen">
          <img src={videoPoster({ ...video.project, posterFrame: `so_${video.still}` }, 1280)} alt="" loading="lazy" decoding="async" draggable={false} />
          <video ref={videoRef} src={src} muted loop playsInline preload="none" />
          <span className="works__paint" />
        </span>
        <span className="works__kind">{video.kind}</span>
        <span className="works__name">{nameOf(video.project)}</span>
      </Link>
    </li>
  );
};

const SelectedWork = () => {
  const { setIsGalleryHovered } = useLayout();
  const [playing, setPlaying] = useState(false);
  const [pinned, setPinned] = useState(false);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const columnRefs = useRef([]);
  const playingRef = useRef(false);
  const heldRef = useRef(false); // the pointer rests on a column, so it stands still

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData);
    const query = window.matchMedia(PINNED);
    const update = () => setPinned(query.matches);
    update();
    query.addEventListener('change', update);
    return () => { query.removeEventListener('change', update); setIsGalleryHovered?.(false); };
  }, [setIsGalleryHovered]);

  // Scrolling runs the columns up and down and, on larger screens, slides the whole row sideways
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let travel = 0;
    let loops = []; // a column holds its pieces twice, so after half its height it can start over unseen
    let frame = 0;
    let last = 0;
    let slide = null; // where the row is now; it glides after the scroll position
    let drifted = 0;
    let pace = 1;

    const measure = () => {
      travel = pinned ? Math.max(0, track.scrollWidth - window.innerWidth) : 0;
      section.style.height = pinned ? `${window.innerHeight + travel / SPEED}px` : '';
      if (!pinned) track.style.transform = '';
      loops = columnRefs.current.map((column) => column.offsetHeight / 2);
    };

    const step = (now) => {
      const seconds = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      const { top } = section.getBoundingClientRect();

      if (pinned) {
        const target = Math.min(travel, Math.max(0, -top * SPEED));
        slide = slide === null ? target : slide + (target - slide) * (1 - Math.exp(-seconds * 11));
        if (Math.abs(target - slide) < 0.1) slide = target;
        track.style.transform = `translate3d(${-slide}px, 0, 0)`;
      }

      pace += ((heldRef.current || !playingRef.current ? 0 : 1) - pace) * Math.min(1, seconds * 6);
      drifted += DRIFT * pace * seconds;
      const run = drifted + Math.max(0, window.innerHeight - top) * 0.22;
      columnRefs.current.forEach((column, index) => {
        const offset = run % loops[index];
        column.style.transform = `translate3d(0, ${index ? offset - loops[index] : -offset}px, 0)`;
      });
      frame = requestAnimationFrame(step);
    };

    measure();
    const sizer = new ResizeObserver(measure);
    sizer.observe(track);
    window.addEventListener('resize', measure);
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      slide = null;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    }, { rootMargin: '100px 0px' });
    watcher.observe(section);

    return () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      watcher.disconnect();
      window.removeEventListener('resize', measure);
      section.style.height = '';
      track.style.transform = '';
    };
  }, [pinned]);

  // Tabbing to a card that is still off to the right scrolls the page until it is in the middle
  const bringIntoView = (event) => {
    if (!pinned || !event.target.matches(':focus-visible')) return;
    const card = event.target.closest('.works__card, .works__end');
    if (!card) return;
    const wanted = card.offsetLeft - (window.innerWidth - card.offsetWidth) / 2;
    window.scrollTo({ top: window.scrollY + sectionRef.current.getBoundingClientRect().top + Math.max(0, wanted) / SPEED });
  };

  const hover = {
    onMouseEnter: () => setIsGalleryHovered?.(true),
    onMouseLeave: () => setIsGalleryHovered?.(false),
    onClick: () => setIsGalleryHovered?.(false),
  };

  return (
    <section className={`section works ${pinned ? 'is-pinned' : ''}`} id="work" ref={sectionRef}>
      <div className="works__view">
        <div className="works__track" ref={trackRef} onFocus={bringIntoView}>
          <div className="works__panel">
            <div className="works__copy">
              <p className="works__label">Selected work</p>
              <PaintTitle first="Ideas brought to" last="life." />
              <p className="works__text">Logos, brands and videos we’ve made for our clients.</p>
              <div className="works__actions">
                <Link href="/work/logos-brandings" className="works__more">See more work</Link>
                <button type="button" className="works__toggle" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause movement' : 'Play movement'}>
                  {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
                </button>
              </div>
            </div>
            <div className="works__columns" onMouseEnter={() => { heldRef.current = true; }} onMouseLeave={() => { heldRef.current = false; }}>
              {COLUMNS.map((column, index) => (
                <div className="works__column" key={column[0].slug} ref={(node) => { if (node) columnRefs.current[index] = node; }}>
                  {[...column, ...column].map((project, place) => {
                    const copy = place >= column.length;
                    return (
                      <Link
                        key={`${project.slug}-${copy}`}
                        href={`/project/${project.slug}`}
                        className="works__tile"
                        draggable={false}
                        aria-hidden={copy || undefined}
                        tabIndex={copy ? -1 : undefined}
                        {...hover}
                      >
                        <span className="works__picture">
                          <img {...imageProps(project.thumbnail, '(max-width: 699px) 46vw, 17vw')} alt={copy ? '' : `${nameOf(project)} branding`} loading="lazy" decoding="async" draggable={false} />
                        </span>
                        <span className="works__tape" aria-hidden="true">{nameOf(project)}</span>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <ul className="works__cards">
            {VIDEOS.map((video) => <VideoCard key={video.slug} video={video} playing={playing} hover={hover} />)}
            <li className="works__end">
              <Link href="/work/video-animations">all {videoAnimationsData.length} videos <span aria-hidden="true">→</span></Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
