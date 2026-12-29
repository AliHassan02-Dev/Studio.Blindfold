'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const NS = 'http://www.w3.org/2000/svg';
const LIMIT = 16;

const draw = (parent, name, attrs) => {
  const node = document.createElementNS(NS, name);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  parent.appendChild(node);
  return node;
};

// One splat: a lumpy blob with spikes, flying droplets and a run of paint
const splat = (size) => {
  const { random } = Math;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '-100 -100 200 300');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.width = `${size}px`;
  const body = draw(svg, 'g', { fill: '#4901ff' });
  const count = 22;
  const points = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const reach = i % 2 ? 26 + random() * 8 : 36 + random() ** 2 * 44;
    return [Math.cos(angle) * reach, Math.sin(angle) * reach];
  });
  const middle = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = middle(points[count - 1], points[0]);
  const path = points.map((point, i) => { const end = middle(point, points[(i + 1) % count]); return `Q${point} ${end}`; }).join(' ');
  draw(body, 'path', { d: `M${start} ${path}Z` });
  for (let i = 0; i < 13; i += 1) {
    const angle = random() * Math.PI * 2;
    const reach = 58 + random() * 38;
    draw(body, 'circle', { cx: Math.cos(angle) * reach, cy: Math.sin(angle) * reach, r: 1 + random() ** 2 * 6 });
  }
  const runs = [-14 + random() * 8, 8 + random() * 14].map((x) => draw(svg, 'line', { x1: x, x2: x, y1: 20, y2: 20, stroke: '#4901ff', 'stroke-width': 4 + random() * 4, 'stroke-linecap': 'round' }));
  return { svg, body, runs };
};

// "dare to shoot us": every click on the black around the form lands a violet paintball
const PaintShots = () => {
  const ref = useRef(null);

  useEffect(() => {
    const layer = ref.current;
    const section = layer.parentElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const shoot = (event) => {
      if (event.button || event.target.closest('.form-container, a, button, input, select, textarea, label')) return;
      const box = layer.getBoundingClientRect();
      const size = gsap.utils.random(150, 290);
      const { svg, body, runs } = splat(size);
      Object.assign(svg.style, { left: `${event.clientX - box.left - size / 2}px`, top: `${event.clientY - box.top - size / 2}px` });
      layer.appendChild(svg);
      while (layer.childElementCount > LIMIT) layer.firstElementChild.remove();
      const timeline = gsap.timeline({ onComplete: () => svg.remove() });
      if (!still) {
        timeline.fromTo(body, { scale: 0.1, rotation: gsap.utils.random(0, 360), transformOrigin: '50% 50%' }, { scale: 1, duration: 0.2, ease: 'back.out(2.4)' }, 0);
        runs.forEach((run) => timeline.to(run, { attr: { y2: gsap.utils.random(60, 170) }, duration: gsap.utils.random(1.4, 2.8), ease: 'power2.out' }, 0.16));
      }
      timeline.to(svg, { opacity: 0, duration: 1.2 }, 9);
    };
    section.addEventListener('click', shoot);
    return () => section.removeEventListener('click', shoot);
  }, []);

  return <div ref={ref} className="paint-shots" aria-hidden="true" />;
};

export default PaintShots;
