'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLayout } from '../context/LayoutContext';
import { servicesData } from '../data/servicesData';
import { videoClip, videoPoster } from '../utils/media';
import PaintTitle from './PaintTitle';

const ROWS = '(min-width: 700px)'; // below this every service opens and closes on its own

// One piece of work. It waits under violet paint until its picture has arrived.
const Piece = ({ piece, large, active, hover }) => {
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [src, setSrc] = useState();
  const { video, project } = piece;
  const picture = video ? videoPoster({ ...project, posterFrame: `so_${video.still}` }, large ? 1280 : 640) : piece.image ?? piece.page;

  useEffect(() => {
    if (!video) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
    if (active && !calm) setSrc(videoClip(project, video.from, video.to, large && window.innerWidth >= 700 ? 1280 : 640));
  }, [active, video, project, large]);

  useEffect(() => {
    if (!src) return;
    if (active) videoRef.current.play().catch(() => {}); // refused in battery saver: the still stays up
    else videoRef.current.pause();
  }, [src, active]);

  return (
    <Link href={`/project/${piece.slug}`} className={`piece ${large ? 'piece--large' : ''} ${active && ready ? 'is-shown' : ''}`} aria-label={piece.alt} draggable={false} {...hover}>
      <span className="piece__shift">
        <img className={piece.page ? 'piece__page' : ''} src={picture} alt={piece.alt} decoding="async" draggable={false} ref={(node) => { if (node?.complete && node.naturalWidth) setReady(true); }} onLoad={() => setReady(true)} />
        {video && <video ref={videoRef} src={src} muted loop playsInline preload="none" />}
      </span>
      <span className="piece__paint" />
    </Link>
  );
};

const Service = ({ service, isOpen, live, onOpen, onHover, onLeave, hover }) => {
  const rowRef = useRef(null);
  const [wasOpen, setWasOpen] = useState(false);
  const active = isOpen && live;

  useEffect(() => { if (active) setWasOpen(true); }, [active]);

  // Pictures that lean away from the pointer
  const follow = (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = rowRef.current.getBoundingClientRect();
    rowRef.current.style.setProperty('--lean-x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    rowRef.current.style.setProperty('--lean-y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  return (
    <li
      ref={rowRef}
      className={`service ${isOpen ? 'is-open' : ''} ${active ? 'is-active' : ''}`}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') onHover(); }}
      onPointerLeave={onLeave}
      onPointerMove={follow}
    >
      <h3 className="service__head">
        <button type="button" aria-expanded={isOpen} aria-controls={`service-${service.key}`} onClick={onOpen}>
          <span className="service__name">{service.name}</span>
          <span className="service__count">{service.count} {service.unit}</span>
        </button>
      </h3>
      <div className="service__body" id={`service-${service.key}`} inert={!isOpen}>
        <div className="service__inner">
          <div className="service__copy">
            <p>{service.text}</p>
            <Link href={service.href}>See all {service.count} {service.unit} <span aria-hidden="true">→</span></Link>
          </div>
          <div className="service__work">
            {(active || wasOpen) && service.work.map((piece, i) => <Piece key={piece.slug} piece={piece} large={i === 0} active={active} hover={hover} />)}
          </div>
        </div>
      </div>
    </li>
  );
};

const ServicesSection = () => {
  const { setIsGalleryHovered } = useLayout();
  const listRef = useRef(null);
  const waiting = useRef(0);
  const [open, setOpen] = useState([0]);
  const [live, setLive] = useState(false);

  // The first row fills up when the section comes into view
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLive(true);
      watcher.disconnect();
    }, { rootMargin: '0px 0px -30% 0px' });
    watcher.observe(listRef.current);
    return () => { watcher.disconnect(); clearTimeout(waiting.current); setIsGalleryHovered?.(false); };
  }, [setIsGalleryHovered]);

  const choose = (index) => {
    clearTimeout(waiting.current);
    if (window.matchMedia(ROWS).matches) setOpen([index]);
    else setOpen((now) => (now.includes(index) ? now.filter((i) => i !== index) : [...now, index]));
  };
  // Resting on a row opens it; passing over it doesn't
  const rest = (index) => {
    clearTimeout(waiting.current);
    if (!window.matchMedia(ROWS).matches) return;
    waiting.current = setTimeout(() => setOpen([index]), 130);
  };

  const hover = {
    onMouseEnter: () => setIsGalleryHovered?.(true),
    onMouseLeave: () => setIsGalleryHovered?.(false),
    onClick: () => setIsGalleryHovered?.(false),
  };

  return (
    <section id="services" className="section section-services" aria-label="Our Services — Brand Identity, Web Development, App Development &amp; More">
      <PaintTitle first="our" last="services" />
      <ul className="services" ref={listRef}>
        {servicesData.map((service, index) => (
          <Service
            key={service.key}
            service={service}
            isOpen={open.includes(index)}
            live={live}
            onOpen={() => choose(index)}
            onHover={() => rest(index)}
            onLeave={() => clearTimeout(waiting.current)}
            hover={hover}
          />
        ))}
      </ul>
    </section>
  );
};

export default ServicesSection;
