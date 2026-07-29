'use client';

import React, { useEffect, useRef } from "react";
import Matter from "matter-js";
import "./FallingPillsServices.css";

const SERVICES = [
  "Strategy & Analysis",
  "Brand Identity",
  "Logo Design",
  "Corporate Design",
  "Ai Graphics",
  "Marketing",
  "Web 3",
  "Web Design",
  "Web Development",
  "App Design",
  "App Development",
  "2D Graphics & Animation",
  "3D Graphics & Animation",
  "Book Design",
  "Book Illustrations",
  "Publishing",
];

export default function FallingPillsServices() {
  const containerRef = useRef(null);
  const pillRefs = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const {
      Engine,
      Bodies,
      Composite,
      Mouse,
      MouseConstraint,
      Events,
    } = Matter;

    const engine = Engine.create({ gravity: { y: 1.2 } });

    let W = 0;
    let H = 0;
    let pillData = [];
    let raf;

    const wallOptions = { isStatic: true, render: { visible: false } };

    const createBounds = (w, h) => [
      Bodies.rectangle(w / 2, h + 60, w * 2, 120, wallOptions),
      Bodies.rectangle(-60, h / 2, 120, h * 2, wallOptions),
      Bodies.rectangle(w + 60, h / 2, 120, h * 2, wallOptions),
    ];

    const buildPills = () => {
      pillData = SERVICES.map((_, i) => {
        const el = pillRefs.current[i];
        const rect = el?.getBoundingClientRect();

        const pw = rect?.width || 160;
        const ph = rect?.height || 60;

        const x = W / 2 + (Math.random() * 80 - 40);
        const y = -(ph + 20) * (i + 1);

        const body = Bodies.rectangle(x, y, pw, ph, {
          chamfer: { radius: ph / 2 },
          restitution: 0.35,
          friction: 0.25,
          frictionAir: 0.02,
          density: 0.004,
          render: { visible: false },
        });

        return { body, el, pw, ph };
      });

      Composite.add(engine.world, pillData.map((p) => p.body));
    };

    const mouse = Mouse.create(container);
    // Prevent mouse from hijacking parent page scrolling when just moving over the section
    mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
    mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);

    const mc = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.25,
        render: { visible: false },
      },
    });

    const setupWorld = () => {
      W = container.clientWidth;
      H = container.clientHeight;

      // Clear previous bodies/constraints
      Composite.clear(engine.world, false);
      
      // Re-add boundaries and newly built pills
      Composite.add(engine.world, createBounds(W, H));
      buildPills();
      
      // CRITICAL FIX: Re-add the mouse constraint that was just cleared! 
      Composite.add(engine.world, mc);
    };

    setupWorld();

    Events.on(mc, "startdrag", () => {
      container.style.cursor = "grabbing";
    });

    Events.on(mc, "enddrag", () => {
      container.style.cursor = "grab";
    });

    const tick = () => {
      Engine.update(engine, 1000 / 60);

      pillData.forEach(({ body, el, pw, ph }) => {
        if (!el) return;

        const { x, y } = body.position;

        el.style.transform = `
          translate(${x - pw / 2}px, ${y - ph / 2}px)
          rotate(${body.angle}rad)
        `;
      });

      raf = requestAnimationFrame(tick);
    };

    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          raf = requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      setupWorld();
      if (started) raf = requestAnimationFrame(tick);
    });

    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      resizeObserver.disconnect();
      Engine.clear(engine);
    };
  }, []);

  return (
    <div className="fps-scene" ref={containerRef}>
      {SERVICES.map((text, i) => (
        <div
          key={i}
          ref={(el) => (pillRefs.current[i] = el)}
          className="fps-pill"
          style={{ transform: "translate(-9999px, -9999px)" }}
        >
          {text}
        </div>
      ))}
    </div>
  );
}