'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

// The line says something doesn't feel right, so its letters start out crooked, straighten up
// as it reaches the middle of the screen, and get knocked about by the pointer.
const CrookedLine = ({ children }) => {
  const ref = useRef(null);
  const [split, setSplit] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setSplit(true);
  }, []);

  useEffect(() => {
    if (!split) return undefined;
    const letters = [...ref.current.querySelectorAll('i')];
    const crooked = letters.map((_, i) => ({ rotation: Math.sin(i * 7.3) * 26, y: Math.cos(i * 4.1) * 20, x: Math.sin(i * 2.7) * 5 }));
    letters.forEach((letter, i) => gsap.set(letter, crooked[i]));
    let settled = false;

    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      gsap.to(letters, { rotation: 0, x: 0, y: 0, duration: 1.1, delay: 0.25, stagger: { each: 0.03, from: 'random' }, ease: 'elastic.out(1, 0.45)', onComplete: () => { settled = true; } });
    }, { rootMargin: '0px 0px -38% 0px' });
    watcher.observe(ref.current);

    const knock = (event) => {
      if (!settled) return;
      letters.forEach((letter) => {
        const box = letter.getBoundingClientRect();
        const dx = box.left + box.width / 2 - event.clientX;
        const dy = box.top + box.height / 2 - event.clientY;
        const away = Math.hypot(dx, dy);
        if (away > 70 || letter.dataset.hit) return;
        letter.dataset.hit = '1';
        const push = (1 - away / 70) * 34;
        gsap.timeline({ onComplete: () => { delete letter.dataset.hit; } })
          .to(letter, { x: (dx / (away || 1)) * push, y: (dy / (away || 1)) * push, rotation: gsap.utils.random(-34, 34), duration: 0.16, ease: 'power2.out' })
          .to(letter, { x: 0, y: 0, rotation: 0, duration: 1, ease: 'elastic.out(1, 0.4)' });
      });
    };
    const heading = ref.current.parentElement;
    heading.addEventListener('pointermove', knock, { passive: true });
    return () => {
      watcher.disconnect();
      heading.removeEventListener('pointermove', knock);
      gsap.killTweensOf(letters);
    };
  }, [split]);

  if (!split) return <span ref={ref}>{children}</span>;
  return (
    <span ref={ref}>
      <span className="visually-hidden">{children}</span>
      <span aria-hidden="true">
        {children.split(' ').map((word, w) => (
          <React.Fragment key={w}>
            {w > 0 && ' '}
            <span className="crooked-word">{[...word].map((letter, i) => <i key={i}>{letter}</i>)}</span>
          </React.Fragment>
        ))}
      </span>
    </span>
  );
};

export default CrookedLine;
