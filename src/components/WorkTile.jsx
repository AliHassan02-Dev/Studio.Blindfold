'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLayout } from '../context/LayoutContext';

// One project on a work page. It waits under violet paint until its picture is on screen, leans away from
// the pointer, and plays its `clip` while the pointer rests on it. With `caption` the name stands below it,
// otherwise it appears on tape.
const WorkTile = ({ project, picture, shape, clip, caption = false, className = '' }) => {
  const { setIsGalleryHovered } = useLayout();
  const ref = useRef(null);
  const videoRef = useRef(null);
  const resting = useRef(0);
  const [ready, setReady] = useState(false);
  const [seen, setSeen] = useState(false);
  const [src, setSrc] = useState();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      watcher.disconnect();
    }, { rootMargin: '0px 0px -8% 0px' });
    watcher.observe(ref.current);
    return () => { watcher.disconnect(); clearTimeout(resting.current); setIsGalleryHovered?.(false); };
  }, [setIsGalleryHovered]);

  const enter = (event) => {
    if (event.pointerType !== 'mouse') return;
    setIsGalleryHovered?.(true);
    if (!clip || window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
    resting.current = setTimeout(() => {
      setSrc(clip);
      videoRef.current.play().catch(() => {}); // the first time it starts by itself once it has loaded
    }, 140);
  };
  const leave = () => {
    clearTimeout(resting.current);
    setIsGalleryHovered?.(false);
    setPlaying(false);
    videoRef.current?.pause();
    if (videoRef.current && !playing) setSrc(undefined); // still loading: stop the download
  };
  const lean = (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--lean-x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    ref.current.style.setProperty('--lean-y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  return (
    <Link
      ref={ref}
      href={`/project/${project.slug}`}
      className={`tile ${ready && seen ? 'is-shown' : ''} ${playing ? 'is-playing' : ''} ${className}`}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPointerMove={lean}
      onClick={() => setIsGalleryHovered?.(false)}
    >
      <span className="tile__frame" style={shape && { aspectRatio: `${shape[0]} / ${shape[1]}` }}>
        <span className="tile__shift">
          <img {...picture} alt={project.projectName} loading="lazy" decoding="async" draggable={false} ref={(node) => { if (node?.complete && node.naturalWidth) setReady(true); }} onLoad={() => setReady(true)} />
          {clip && <video ref={videoRef} src={src} autoPlay={Boolean(src)} muted loop playsInline preload="none" onPlaying={() => setPlaying(true)} />}
        </span>
        <span className="tile__paint" />
        {!caption && <span className="tile__tape" aria-hidden="true">{project.projectName}</span>}
      </span>
      {caption && <h2 className="tile__name">{project.projectName}</h2>}
    </Link>
  );
};

export default WorkTile;
