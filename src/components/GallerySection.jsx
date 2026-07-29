'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useLayout } from '../context/LayoutContext';
import { projectsData, websiteProjectsOnly } from '../data/projectsData';

const positions = [
  { tapes: ['top-left', 'bottom-right'], rot: -8, x: 0, y: 45, z: 20 },
  { tapes: ['top-right'], rot: 15, x: 8, y: 22, z: 10 },
  { tapes: ['bottom-left'], rot: -27, x: 17, y: 32, z: 30 },
  { tapes: ['top-left', 'top-right'], rot: 0, x: 36, y: 44, z: 45 },
  { tapes: ['bottom-right'], rot: 0, x: 36, y: 15, z: 1 },
  { tapes: ['top-right', 'bottom-left'], rot: 24, x: 55, y: 32, z: 40 },
  { tapes: ['top-left'], rot: -24, x: 75, y: 44, z: 45 },
];

export const logosPositions = [
  { tapes: ['top-left', 'bottom-right'], rot: -8, x: 0, y: 45, z: 20 },
  { tapes: ['top-right'], rot: 15, x: 8, y: 22, z: 10 },
  { tapes: ['bottom-left'], rot: -27, x: 17, y: 32, z: 30 },
  { tapes: ['top-left', 'top-right'], rot: 0, x: 36, y: 44, z: 45 },
  { tapes: ['bottom-right'], rot: 0, x: 36, y: 15, z: 1 },
  { tapes: ['top-right', 'bottom-left'], rot: 24, x: 55, y: 32, z: 40 },
  { tapes: ['top-left'], rot: -24, x: 75, y: 44, z: 45 },
  { tapes: ['top-left', 'bottom-right'], rot: -8, x: 0, y: -35, z: 10 },
  { tapes: ['top-right'], rot: -20, x: 13, y: -35, z: 20 },
  { tapes: ['bottom-left'], rot: -15, x: 0, y: 10, z: 30 },
  { tapes: ['top-left', 'top-right'], rot: 6, x: 28, y: 10, z: 45 },
  { tapes: ['bottom-right'], rot: 0, x: 40, y: -30, z: 46 },
  { tapes: ['top-right', 'bottom-left'], rot: -10, x: 58, y: 14, z: 40 },
  { tapes: ['top-left'], rot: -8, x: 75, y: -28, z: 45 },
];

export const buildGalleryImages = (projects, customPositions) => projects.map((proj, i) => {
  const posArray = customPositions || positions;
  const pos = posArray[i % posArray.length];
  let modalImage = '';
  if (proj.hasBeforeAfter) {
    modalImage = proj.projectImage.after || proj.projectImage.before;
  } else {
    modalImage = typeof proj.projectImage === 'string' ? proj.projectImage : proj.projectImage?.V1;
  }

  return {
    id: proj.id,
    slug: proj.slug,
    url: proj.thumbnail,
    modalUrl: modalImage,
    tapes: pos.tapes,
    rot: pos.rot,
    x: pos.x,
    y: pos.y,
    z: pos.z,
    title: proj.projectName,
    category: proj.service,
    description: proj.projectDescription,
    year: '2024'
  };
});

export const websiteProjects = websiteProjectsOnly.slice(0, 7);
export const galleryImages = buildGalleryImages(websiteProjects);

const GallerySection = (props) => {
  const context = useLayout();
  const activeGalleryItem = props.activeGalleryItem ?? context.activeGalleryItem;
  const setIsGalleryHovered = props.setIsGalleryHovered ?? context.setIsGalleryHovered;
  const projects = props.projects || websiteProjects;
  const titleLine1 = props.titleLine1 || 'websites';
  const titleLine2 = props.titleLine2 || 'gallery';
  const isLogosPage = props.isLogosPage || false;

  const galleryRef = useRef(null);
  const isInlineTitle = !isLogosPage && titleLine1 === 'websites' && titleLine2 === 'gallery';
  const inlineTitle = `${titleLine1} ${titleLine2}`;
  // Debounce ref: prevents 'View Project' cursor from flickering when moving
  // quickly between adjacent gallery items (onMouseLeave fires before onMouseEnter
  // of the next item, causing a brief gap where nothing is hovered).
  const hoverLeaveTimerRef = useRef(null);
  const items = buildGalleryImages(projects, isLogosPage ? logosPositions : positions);
  const [trackHeight, setTrackHeight] = useState(0);

  useEffect(() => {
    return () => {
      if (hoverLeaveTimerRef.current) {
        clearTimeout(hoverLeaveTimerRef.current);
        hoverLeaveTimerRef.current = null;
      }

      if (typeof setIsGalleryHovered === "function") {
        setIsGalleryHovered?.(false);
      }
    };
  }, [setIsGalleryHovered]);

  useEffect(() => {
    if (!isLogosPage) return;

    const calculateHeight = () => {
      const track = galleryRef.current?.querySelector('.gallery-track');
      const galleryItems = track?.querySelectorAll('.gallery-item');
      if (!track || !galleryItems || galleryItems.length === 0) return;

      let maxBottom = 0;
      const trackRect = track.getBoundingClientRect();

      galleryItems.forEach(item => {
        const rect = item.getBoundingClientRect();
        const bottom = rect.bottom - trackRect.top;
        if (bottom > maxBottom) maxBottom = bottom;
      });

      if (maxBottom > 0) setTrackHeight(maxBottom + 150);
    };

    const resizeObserver = new ResizeObserver(() => calculateHeight());
    const track = galleryRef.current?.querySelector('.gallery-track');
    if (track) resizeObserver.observe(track);

    const images = galleryRef.current?.querySelectorAll('.gallery-image');
    images?.forEach(img => img.addEventListener('load', calculateHeight));

    calculateHeight();
    const t1 = setTimeout(calculateHeight, 100);
    const t2 = setTimeout(calculateHeight, 500);
    const t3 = setTimeout(calculateHeight, 1500);

    return () => {
      resizeObserver.disconnect();
      images?.forEach(img => img.removeEventListener('load', calculateHeight));
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isLogosPage, items.length]);

  useEffect(() => {
    const gallerySection = galleryRef.current;
    if (!gallerySection) return;

    const chars1 = gallerySection.querySelectorAll('.gallery-line-1 .char, .gallery-line-inline .char');
    const chars2 = gallerySection.querySelectorAll('.gallery-line-2 .char');
    const underline = gallerySection.querySelector('.true-underline');

    if (chars1.length > 0) {
      gsap.fromTo(chars1,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: 'power3.out', scrollTrigger: { trigger: gallerySection, start: 'top 85%' } }
      );
    }

    if (chars2.length > 0) {
      gsap.fromTo(chars2,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: 'power3.out', delay: 0.2, scrollTrigger: { trigger: gallerySection, start: 'top 85%' } }
      );
    }

    if (underline) {
      gsap.fromTo(underline,
        { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
        { scaleX: 1, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.6, scrollTrigger: { trigger: gallerySection, start: 'top 85%' } }
      );
    }

    const galleryItems = gallerySection.querySelectorAll('.gallery-item');
    if (galleryItems.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          galleryItems.forEach((item, idx) => {
            gsap.fromTo(item,
              { x: '100vw', opacity: 0, visibility: 'visible' },
              { x: 0, opacity: 1, duration: 0.5, delay: idx * 0.1, ease: 'power2.out' }
            );
            const tapes = item.querySelectorAll('.tape-img');
            tapes.forEach((tape) => {
              const r = Math.random() * 60 - 30;
              gsap.fromTo(tape,
                { scale: 3, opacity: 0, rotate: r + 20 },
                { scale: 1, opacity: 0.9, rotate: r, duration: 0.2, delay: idx * 0.1 + 0.3, ease: 'expo.out' }
              );
              gsap.to(tape, { scale: 1.1, duration: 0.08, delay: idx * 0.1 + 0.45, yoyo: true, repeat: 1 });
            });
          });
          observer.unobserve(gallerySection);
        }
      });
    }, { threshold: 0.1 });

    observer.observe(gallerySection);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={galleryRef}
      className={`section section-gallery ${isLogosPage ? 'section-gallery--logos' : ''}`}
    >
      <h2 className="gallery-title">
        {isInlineTitle ? (
          <span className="gallery-line-inline">
            {titleLine1.split('').map((char, i) => <span key={`w-${i}`} className="char">{char === ' ' ? '\u00A0' : char}</span>)}
            <span className="char">&nbsp;</span>
            <span className="italic-true">
              {titleLine2.split('').map((char, i) => <span key={`g-${i}`} className="char">{char === ' ' ? '\u00A0' : char}</span>)}
              <img src="/assets/real/546cc7_3a99cdb3e4a04b2a82bb4e86cd51ed40~mv2.png" className="true-underline" alt="" />
            </span>
          </span>
        ) : (
          <>
            <span className="gallery-line-1">
              {titleLine1.split('').map((char, i) => <span key={`w-${i}`} className="char">{char === ' ' ? '\u00A0' : char}</span>)}
            </span>
            <span className="gallery-line-2">
              <span className="italic-true">
                {titleLine2.split('').map((char, i) => <span key={`g-${i}`} className="char">{char === ' ' ? '\u00A0' : char}</span>)}
                <img src="/assets/real/546cc7_3a99cdb3e4a04b2a82bb4e86cd51ed40~mv2.png" className="true-underline" alt="" />
              </span>
            </span>
          </>
        )}
      </h2>

      <div className="gallery-track-container">
        <div
          className="gallery-track"
          style={isLogosPage ? {
            height: trackHeight > 0 ? `${trackHeight}px` : `${Math.ceil(items.length / 7) * 100}vh`,
            position: 'relative'
          } : {}}
        >
          {items.map((img, idx) => {
            const row = isLogosPage ? Math.floor(idx / 7) : 0;
            const topStyle = isLogosPage ? `calc(${img.y * 0.8}vh + ${row * 100}vh)` : `${img.y}%`;
            const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
            const xPos = isMobile ? (img.x * 0.7 + 15) : img.x;

            return (
              <Link
                href={`/project/${img.slug}`}
                key={idx}
                data-index={idx}
                className={`gallery-item ${activeGalleryItem === idx ? 'gallery-item--active' : ''}`}
                style={{
                  transform: `rotate(${img.rot}deg)`,
                  left: `${xPos}%`,
                  top: topStyle,
                  zIndex: img.z
                }}
                onClick={() => {
                  if (hoverLeaveTimerRef.current) {
                    clearTimeout(hoverLeaveTimerRef.current);
                    hoverLeaveTimerRef.current = null;
                  }
                  setIsGalleryHovered?.(false);
                }}
                onMouseEnter={() => {
                  // Cancel any pending leave timer so cursor stays visible
                  if (hoverLeaveTimerRef.current) {
                    clearTimeout(hoverLeaveTimerRef.current);
                    hoverLeaveTimerRef.current = null;
                  }
                  setIsGalleryHovered(true);
                }}
                onMouseLeave={() => {
                  // Delay hiding so cross-item moves don't cause a flicker
                  hoverLeaveTimerRef.current = setTimeout(() => {
                    if (typeof setIsGalleryHovered === 'function') {
                      setIsGalleryHovered?.(false);
                    }
                    hoverLeaveTimerRef.current = null;
                  }, 80);
                }}
              >
                <img src={img.url} alt={img.title} className="gallery-image" loading="lazy" />
                {img.tapes.map((pos, tIdx) => (
                  <img key={tIdx} src="/assets/real/chit.png" className={`tape-img tape-${pos}`} alt="" />
                ))}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
