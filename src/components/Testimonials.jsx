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

  const resetAutoPlay = () => {
    clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(nextSlide, 4500);
  };

  const handleCardClick = (index) => {
    if (isDragging.current) return;
    setActiveIndex(index);
    resetAutoPlay();
  };

  useEffect(() => {
    const proxy = document.createElement('div');
    Draggable.create(proxy, {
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
  }, [nextSlide, prevSlide]);

  return (
    <section className="section section-testimonials">
      <div className="testimonials-layout">
        <div className="testimonials-left">
          <h2 className="testimonials-heading anim-fade-up">
            What they <span className="italic-serif">say about</span> us.
          </h2>
          <p className="testimonials-para anim-fade-up">
            We don't just build interfaces; we forge digital identities. Our clients are leaders in innovation, design, and architecture who demand nothing less than perfection.
          </p>
        </div>

        <div className="testimonials-right anim-fade-up" ref={containerRef}>
          <div className="stack-container-3d">
            {testimonials.map((item, index) => {
              let diff = index - activeIndex;
              if (diff > testimonials.length / 2) diff -= testimonials.length;
              if (diff < -testimonials.length / 2) diff += testimonials.length;

              const absDiff = Math.abs(diff);
              const isActive = index === activeIndex;

              const xPos = diff * 110;
              const zPos = absDiff * -150;
              const rotY = diff * -25;
              const opacity = Math.max(0, 1 - absDiff * 0.4);
              const scale = 1 - absDiff * 0.15;

              return (
                <div
                  key={item.id}
                  className={`testimonial-card ${isActive ? 'active' : ''}`}
                  onClick={() => handleCardClick(index)}
                  style={{
                    transform: `translate3d(${xPos}px, 0, ${zPos}px) rotateY(${rotY}deg) scale(${scale})`,
                    opacity: opacity,
                    zIndex: 100 - absDiff,
                    pointerEvents: absDiff > 1 ? 'none' : 'auto'
                  }}
                >
                  <div className="card-glass-overlay"></div>
                  <div className="card-content">
                    <div className="rating-stars">
                      {[...Array(item.rating)].map((_, i) => (
                        <span key={i} className="star">★</span>
                      ))}
                    </div>
                    <p className="testimonial-text">"{item.text}"</p>
                    <div className="client-info">
                      <img src={item.image} alt={item.name} className="client-avatar" />
                      <div className="client-details">
                        <h4 className="client-name">{item.name}</h4>
                        <p className="client-role">{item.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
