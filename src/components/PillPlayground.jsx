'use client';

import React, { useEffect, useRef } from 'react';
import { servicesData } from '../data/servicesData';
import './PillPlayground.css';

const all = servicesData.flatMap((service) => service.pills);
const PILLS = all.map((_, i) => all[(i * 7) % all.length]); // mixed, so one service doesn't fall in a lump

const clamp = (min, max, value) => Math.min(max, Math.max(min, value));

// Pours the pills in from above. They pile up, can be picked up and thrown, and jump away from a click or tap.
const pour = ({ Engine, Bodies, Body, Composite, Constraint, Events, Query }, scene, elements) => {
  const engine = Engine.create({ gravity: { y: 1.25 } });
  const width = scene.clientWidth;
  const height = scene.clientHeight;
  const side = { isStatic: true, friction: 0, restitution: 0.4 };
  Composite.add(engine.world, [
    Bodies.rectangle(width / 2, height + 100, width * 3, 200, { isStatic: true, friction: 0.6 }),
    Bodies.rectangle(-100, height / 2 - 2000, 200, height + 4400, side),
    Bodies.rectangle(width + 100, height / 2 - 2000, 200, height + 4400, side),
  ]);

  const pills = elements.map((el, i) => {
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const x = clamp(w / 2 + 10, width - w / 2 - 10, width * (0.5 + 0.4 * Math.sin(i * 2.4)));
    const body = Bodies.rectangle(x, -h, w, h, { chamfer: { radius: h / 2 - 1 }, restitution: 0.36, friction: 0.1, frictionAir: 0.012, density: 0.004, angle: Math.sin(i * 5.1) * 0.5 });
    Body.setVelocity(body, { x: Math.sin(i * 3.7) * 3, y: 12 });
    return { body, el, w, h, turn: 0, wait: i * 7, wild: 0, lit: 0 };
  });
  const bodies = pills.map((pill) => pill.body);
  const pillOf = (body) => pills[bodies.indexOf(body)];

  // Whatever a thrown pill hits turns violet for a moment
  const light = (pill) => { pill.lit = 42; pill.el.classList.add('is-hit'); };
  Events.on(engine, 'collisionStart', ({ pairs }) => pairs.forEach(({ bodyA, bodyB }) => {
    const a = pillOf(bodyA);
    const b = pillOf(bodyB);
    if (!a || !b || (!a.wild && !b.wild)) return;
    if (Math.hypot(bodyA.velocity.x - bodyB.velocity.x, bodyA.velocity.y - bodyB.velocity.y) < 5) return;
    light(a);
    light(b);
  }));

  const step = () => {
    pills.forEach((pill) => {
      const { body, el, h } = pill;
      if (pill.wait === 0) { Composite.add(engine.world, body); el.style.visibility = 'visible'; }
      if (pill.wait >= 0) { pill.wait -= 1; return; }
      if (pill.wild) pill.wild -= 1;
      if (pill.lit && (pill.lit -= 1) === 0) el.classList.remove('is-hit');
      if (body.speed > 42) Body.setVelocity(body, { x: (body.velocity.x * 42) / body.speed, y: (body.velocity.y * 42) / body.speed });
      // However hard they are pushed, they stay in the section
      const { min, max } = body.bounds;
      const x = min.x < -8 ? -min.x : max.x > width + 8 ? width - max.x : 0;
      const y = max.y > height + h / 2 ? height - max.y : 0;
      if (x || y) Body.setPosition(body, { x: body.position.x + x, y: body.position.y + y });
    });
    Engine.update(engine, 1000 / 60);
  };
  const paint = () => pills.forEach((pill) => {
    const { body, el, w, h } = pill;
    // A pill looks the same turned half way round, so one that lands upside down gets its text righted
    if (body.angularSpeed < 0.03 && Math.cos(body.angle + pill.turn) < -0.15) pill.turn = pill.turn ? 0 : Math.PI;
    el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle + pill.turn}rad)`;
  });

  let hand = null; // holds the pill that is picked up
  let press = null;
  const at = (event) => {
    const box = scene.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const jump = (point) => {
    const reach = Math.max(300, width * 0.32);
    pills.forEach((pill) => {
      if (pill.wait >= 0) return;
      const { body } = pill;
      const x = body.position.x - point.x;
      const y = body.position.y - point.y;
      const force = 1 - Math.hypot(x, y) / reach;
      if (force <= 0) return;
      pill.wild = 70;
      Body.setVelocity(body, { x: (x / reach) * 26 * force + Math.sign(x) * 4 * force, y: -10 - 20 * force });
      Body.setAngularVelocity(body, clamp(-0.12, 0.12, (x / reach) * 0.3));
      if (force > 0.55) light(pill);
    });
  };
  const down = (event) => {
    if (event.button || !event.isPrimary) return;
    const point = at(event);
    press = { x: event.clientX, y: event.clientY };
    const [body] = Query.point(bodies, point);
    if (!body) return;
    hand = Constraint.create({ pointA: point, bodyB: body, pointB: { x: point.x - body.position.x, y: point.y - body.position.y }, length: 0.01, stiffness: 0.16, damping: 0.1 });
    Composite.add(engine.world, hand);
    scene.setPointerCapture(event.pointerId);
    scene.classList.add('is-dragging');
  };
  const move = (event) => {
    const point = at(event);
    if (hand) {
      hand.pointA = { x: clamp(0, width, point.x), y: Math.min(height, point.y) };
      pillOf(hand.bodyB).wild = 90;
      return;
    }
    // A quick swipe knocks pills out of the way
    if (event.buttons || Math.hypot(event.movementX, event.movementY) < 8) return;
    Query.point(bodies, point).forEach((body) => Body.setVelocity(body, { x: clamp(-15, 15, event.movementX * 0.35), y: clamp(-15, 15, event.movementY * 0.35 - 3) }));
  };
  const letGo = (event) => {
    if (hand) Composite.remove(engine.world, hand);
    hand = null;
    scene.classList.remove('is-dragging');
    if (press && event.type === 'pointerup' && Math.hypot(event.clientX - press.x, event.clientY - press.y) < 6) jump(at(event));
    press = null;
  };
  const listeners = { pointerdown: down, pointermove: move, pointerup: letGo, pointercancel: letGo };
  Object.entries(listeners).forEach(([name, fn]) => scene.addEventListener(name, fn));

  let frame = 0;
  let last = 0;
  let owed = 0;
  let scrolled = 0;
  const tick = (now) => {
    owed = Math.min(owed + (last ? now - last : 16.7), 50); // same speed on 60, 120 and 144 Hz screens
    last = now;
    // Scrolling shakes the pile
    const shake = clamp(-9, 9, (window.scrollY - scrolled) * 0.09);
    scrolled = window.scrollY;
    if (Math.abs(shake) > 1.2) pills.forEach(({ body, wait }, i) => { if (wait < 0 && body.position.y > 0) Body.setVelocity(body, { x: body.velocity.x + Math.sin(i * 3.3) * shake * 0.14, y: body.velocity.y - Math.abs(shake) * 0.2 }); });
    while (owed >= 16.6) { step(); owed -= 16.67; }
    paint();
    frame = requestAnimationFrame(tick);
  };
  const watcher = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    last = 0;
    scrolled = window.scrollY;
    if (entry.isIntersecting) frame = requestAnimationFrame(tick);
  });
  watcher.observe(scene);

  return () => {
    cancelAnimationFrame(frame);
    watcher.disconnect();
    Object.entries(listeners).forEach(([name, fn]) => scene.removeEventListener(name, fn));
    scene.classList.remove('is-dragging');
    pills.forEach(({ el }) => { el.style.visibility = 'hidden'; el.classList.remove('is-hit'); });
    Events.off(engine);
    Composite.clear(engine.world, false);
    Engine.clear(engine);
  };
};

// A section to play with, between the websites and the services
const PillPlayground = () => {
  const sceneRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const scene = sceneRef.current;
    let undo = () => {};
    let timer = 0;
    let gone = false;
    let width = 0;
    let matter;
    let loading;
    const load = () => { loading ??= import('matter-js').then((module) => { matter = module.default; }); return loading; };
    const start = () => {
      if (!scene.clientWidth) return; // the visitor has just left the page
      undo();
      width = scene.clientWidth;
      undo = pour(matter, scene, [...scene.children]);
    };
    // Phones change the height while scrolling, so only a new width pours them again
    const sizer = new ResizeObserver(() => {
      if (Math.abs(scene.clientWidth - width) < 2) return;
      clearTimeout(timer);
      timer = setTimeout(start, 200);
    });
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      load();
    }, { rootMargin: '900px 0px' });
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      load().then(() => { if (!gone) { start(); sizer.observe(scene); } });
    }, { rootMargin: '0px 0px -28% 0px' });
    near.observe(scene);
    seen.observe(scene);
    return () => {
      gone = true;
      clearTimeout(timer);
      [near, seen, sizer].forEach((observer) => observer.disconnect());
      undo();
    };
  }, []);

  return (
    <section className="playground" aria-label="What we do">
      <ul className="pills" ref={sceneRef}>
        {PILLS.map((text) => <li key={text} className="pill">{text}</li>)}
      </ul>
    </section>
  );
};

export default PillPlayground;
