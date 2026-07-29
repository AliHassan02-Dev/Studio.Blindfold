'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/all';

gsap.registerPlugin(Draggable);

const testimonials = [
  {
    id: 1,
    name: "Alexander Wright",
    role: "Founding Partner, ArchiTech",
    text: "The level of sophistication and technical prowess delivered was unprecedented. They didn't just build a site; they created a digital universe for our brand.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    rating: 5
  },
  {
    id: 2,
    name: "Elena Rodriguez",
    role: "Director of Innovation, Nexa",
    text: "Brutalism meets high-fidelity performance. A rare combination of raw aesthetic and buttery-smooth interactions that converted our visitors into advocates.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
    rating: 5
  },
  {
    id: 3,
    name: "Marcus Thorne",
    role: "Creative Lead, Ghost Media",
    text: "Working with them was like seeing the future of the web. The 3D integration in our portfolio is still the main topic of conversation in every client meeting.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    rating: 5
  },
  {
    id: 4,
    name: "Sienna Vane",
    role: "CEO, Luminara",
    text: "Minimalist, powerful, and undeniably cool. They understood our vision immediately and turned it into something far beyond our initial expectations.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sienna",
    rating: 5
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const autoPlayRef = useRef(null);
  const isDragging = useRef(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    autoPlayRef.current = setInterval(nextSlide, 4500);
    return () => clearInterval(autoPlayRef.current);
  }, [nextSlide]);

  const resetAutoPlay = useCallback(() => {
    clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(nextSlide, 4500);
  }, [nextSlide]);

  const handleCardClick = (index) => {
    if (isDragging.current) return;
    setActiveIndex(index);
    resetAutoPlay();
  };

  const pauseAutoPlay = () => {
    clearInterval(autoPlayRef.current);
  };

  useEffect(() => {
    const proxy = document.createElement('div');
    const draggable = Draggable.create(proxy, {
      type: 'x',
      trigger: containerRef.current,
      onDragStart: () => {
        isDragging.current = true;
        clearInterval(autoPlayRef.current);
      },
      onDragEnd: function () {
        isDragging.current = false;
        resetAutoPlay();
        if (this.x < -50) nextSlide();
        else if (this.x > 50) prevSlide();
        gsap.set(this.target, { x: 0 });
      }
    });

    return () => {
      draggable.forEach((instance) => instance.kill());
    };
  }, [nextSlide, prevSlide, resetAutoPlay]);

  return (
    <section className="section section-testimonials">
      <div className="testimonials-shell anim-fade-up">
        <div className="testimonials-ambient testimonials-ambient--left" />
        <div className="testimonials-ambient testimonials-ambient--right" />

        <div className="testimonials-copy">
          <p className="testimonials-kicker">Client proof</p>
          <h2 className="testimonials-heading">
            Here’s how we <span className="italic-serif">crafted</span> their success
          </h2>
          <p className="testimonials-para">
            Swipe, drag, or tap through a few notes from teams who trusted us with their brand worlds.
          </p>
        </div>

        <div
          className="testimonials-stage"
          ref={containerRef}
          onMouseEnter={pauseAutoPlay}
          onMouseLeave={resetAutoPlay}
          onFocus={pauseAutoPlay}
          onBlur={resetAutoPlay}
        >
          <div className="stack-container-3d">
            {testimonials.map((item, index) => {
              let diff = index - activeIndex;
              if (diff > testimonials.length / 2) diff -= testimonials.length;
              if (diff < -testimonials.length / 2) diff += testimonials.length;

              const absDiff = Math.abs(diff);
              const isActive = index === activeIndex;
              const isVisible = absDiff <= 1;
              const xPos = diff * 260;
              const yPos = isActive ? 0 : 20;
              const scale = isActive ? 1 : 0.88;
              const opacity = isVisible ? (isActive ? 1 : 0.48) : 0;
              const rotation = diff * 2;

              return (
                <article
                  key={item.id}
                  className={`testimonial-card ${isActive ? 'active' : ''}`}
                  onClick={() => handleCardClick(index)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      handleCardClick(index);
                    }
                  }}
                  role="button"
                  tabIndex={isVisible ? 0 : -1}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={isActive ? 'true' : undefined}
                  style={{
                    '--card-x': `${xPos}px`,
                    '--card-y': `${yPos}px`,
                    '--card-scale': scale,
                    '--card-rotate': `${rotation}deg`,
                    opacity,
                    zIndex: isActive ? 10 : 5 - absDiff,
                    pointerEvents: absDiff > 1 ? 'none' : 'auto'
                  }}
                >
                  <div className="card-glass-overlay"></div>
                  <div className="card-content">
                    <p className="testimonial-text">"{item.text}"</p>
                    <div className="client-info">
                      <img src={item.image} alt={item.name} className="client-avatar" />
                      <div className="client-details">
                        <h4 className="client-name">{item.name}</h4>
                        <p className="client-role">{item.role}</p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="testimonial-dots" aria-label="Choose testimonial">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`testimonial-dot ${index === activeIndex ? 'active' : ''}`}
              aria-label={`Show testimonial ${index + 1}`}
              aria-pressed={index === activeIndex}
              onClick={() => handleCardClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
