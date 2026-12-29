'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

const ESCAPES = 4;

// The hand-drawn eye watches the pointer and jumps away when you try to catch it.
// After a few tries it gives up. With a keyboard it is caught on the first press.
const CatchUs = () => {
  const wrapRef = useRef(null);
  const eyeRef = useRef(null);
  const pupilRef = useRef(null);
  const escapes = useRef(0);
  const busy = useRef(false);
  const [caught, setCaught] = useState(false);

  const blink = () => gsap.fromTo(eyeRef.current?.querySelector('g'), { scaleY: 1 }, { scaleY: 0.08, transformOrigin: '50% 45%', duration: 0.09, yoyo: true, repeat: 1, ease: 'power1.in' });

  const escape = (fromX) => {
    if (busy.current || escapes.current >= ESCAPES) return false;
    busy.current = true;
    escapes.current += 1;
    const room = Math.min(wrapRef.current.parentElement.clientWidth * 0.34, 430);
    const now = Number(gsap.getProperty(eyeRef.current, 'x')) || 0;
    // Away from the pointer, but never off the edge
    let to = now + (fromX > 0 ? -1 : 1) * gsap.utils.random(room * 0.55, room);
    if (Math.abs(to) > room) to = -Math.sign(to) * gsap.utils.random(room * 0.3, room * 0.8);
    gsap.timeline({ onComplete: () => { busy.current = false; } })
      .to(eyeRef.current, { x: to, duration: 0.34, ease: 'power3.inOut' }, 0)
      .to(eyeRef.current, { y: -44, rotation: to > now ? 16 : -16, duration: 0.17, ease: 'power2.out', yoyo: true, repeat: 1 }, 0)
      .fromTo(eyeRef.current, { scaleX: 1.18, scaleY: 0.78 }, { scaleX: 1, scaleY: 1, duration: 0.4, ease: 'elastic.out(1.2, 0.4)' }, 0.34);
    return true;
  };

  useEffect(() => {
    const eye = eyeRef.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) { escapes.current = ESCAPES; return undefined; }
    const lookX = gsap.quickTo(pupilRef.current, 'x', { duration: 0.35, ease: 'power3.out' });
    const lookY = gsap.quickTo(pupilRef.current, 'y', { duration: 0.35, ease: 'power3.out' });

    const watch = (event) => {
      const box = eye.getBoundingClientRect();
      if (box.bottom < -200 || box.top > window.innerHeight + 200) return;
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const away = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, away / 160);
      lookX((dx / away) * 20 * reach);
      lookY((dy / away) * 9 * reach);
      if (event.pointerType === 'mouse' && away < 74) escape(dx);
    };
    window.addEventListener('pointermove', watch, { passive: true });
    const lids = window.setInterval(blink, 4200);
    return () => {
      window.removeEventListener('pointermove', watch);
      window.clearInterval(lids);
      gsap.killTweensOf([eye, pupilRef.current]);
    };
  }, []);

  const grab = (event) => {
    // A tap makes it jump until it runs out of escapes; Enter or Space catches it straight away
    if (event.detail > 0 && escape(event.clientX - window.innerWidth / 2)) return;
    if (busy.current) return;
    setCaught(true);
    gsap.to(eyeRef.current, { x: 0, y: 0, rotation: 0, duration: 0.6, ease: 'elastic.out(1, 0.55)' });
  };

  return (
    <div ref={wrapRef} className={`catch-us ${caught ? 'is-caught' : ''}`}>
      <button ref={eyeRef} type="button" className="catch-us__eye" onClick={grab} aria-label="Catch us">
        <svg viewBox="-6 -8 187 100" aria-hidden="true">
          <defs>
            <filter id="chalk" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" />
              <feDisplacementMap in="SourceGraphic" scale="5" />
            </filter>
          </defs>
          <g filter="url(#chalk)">
            <path d="M2 40 L58 35 L92 4 L127 35 L173 41 L126 50 L92 74 L60 50 Z M36 50 L28 66 M62 56 L56 72 M122 56 L130 70 M144 51 L153 64" />
            <circle ref={pupilRef} cx="91" cy="39" r="9" />
          </g>
        </svg>
      </button>
      <p className="catch-us-text" aria-live="polite">
        {caught ? <Link href="/contact">you caught us. say hello</Link> : 'catch us'}
      </p>
    </div>
  );
};

export default CatchUs;
