'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import PaintTitle from './PaintTitle';
import './CircularBookCarousel.css';
import { bookProjects } from '../data/projectsData';
import { imageProps } from '../utils/media';

const BOOKS = bookProjects
  .filter(book => book.featured)
  .map((book) => ({
  id: book.id,
  slug: book.slug,
  title: book.projectName,
  desc: book.projectDescription,
  cover: book.homepageThumbnail || book.thumbnail,
}));

const TOTAL_BOOKS = BOOKS.length;
const PI2 = Math.PI * 2;
const getRotationForIndex = (index) => (Math.PI / 2) - (index / TOTAL_BOOKS) * PI2;

const CircularBookCarousel = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  const containerRef = useRef(null);
  const itemsRef = useRef([]);
  const notchRef = useRef(null);
  // How far the closed stack is fanned out (0 to 1) and which way it leans; follows scroll and pointer
  const fanRef = useRef({ now: 0, lean: 0, drawn: -1, pointer: null });
  const notchContentRefs = useRef({
    title: null,
    descLines: [],
    right: null,
    close: null
  });
  
  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    currentX: 0,
    hasMoved: false, // Track if it's a drag or a click
    currentRotation: 0,
    targetRotation: 0,
    velocity: 0,
    lastUpdateRotation: -999,
    lastUpdateRevealed: null
  });

  // ─── Core Logic: Update Item Positions ──────────────────────────────
  const updatePositions = useCallback((rotation, revealedState, animatingState) => {
    const viewportWidth = window.innerWidth;
    const isMobile = viewportWidth < 768;
    const isTablet = viewportWidth >= 768 && viewportWidth < 1180;
    const currentRadius = revealedState
      ? isMobile
        ? 250
        : isTablet
          ? 340
          : 550
      : 0;
    
    // Floating animation offset: Slowly fade out based on velocity
    const velocityFactor = Math.max(0, 1 - Math.abs(dragRef.current.velocity) * 15);
    const floatAmount = revealedState ? (Math.sin(Date.now() * 0.002) * 20 * velocityFactor) : 0;

    itemsRef.current.forEach((item, i) => {
      if (!item) return;

      if (!revealedState && !animatingState) {
        const isHovered = hoveredIndex === i;
        const depthOffset = i - (TOTAL_BOOKS - 1) / 2;
        const { now: fan, lean } = fanRef.current;
        gsap.to(item, {
          x: depthOffset * (6 + fan * (isMobile ? 17 : 46)),
          y: Math.abs(depthOffset) * (1 + fan * 7) - (isHovered ? 26 : 0),
          z: -i * 30,
          rotationY: depthOffset * -8 * fan + lean * 14,
          rotationZ: depthOffset * (2 + fan * 9) + lean * 5,
          scale: isHovered ? 1.14 : 1.05,
          opacity: 1,
          filter: `brightness(${isHovered ? 108 : 100 - i * 7}%)`,
          duration: 0.5,
          ease: 'power3.out',
          zIndex: isHovered ? 100 : TOTAL_BOOKS - i,
          overwrite: 'auto'
        });
      } else {
        const angle = ((i / TOTAL_BOOKS) * Math.PI * 2) + rotation;
        const x = Math.cos(angle) * currentRadius;
        const z = Math.sin(angle) * currentRadius;
        
        const distanceFromFront = Math.sin(angle);
        const isActive = distanceFromFront > 0.985; // Sharp focus
        const y = (Math.sin(angle) * (isTablet ? 58 : 80)) + (isActive ? floatAmount : 0);

        const scale = (isTablet ? 0.54 : 0.6) + (distanceFromFront + 1) * (isTablet ? 0.2 : 0.23);
        const opacity = 0.2 + (distanceFromFront + 1) * 0.6;
        const brightness = 30 + (distanceFromFront + 1) * 45;

        gsap.to(item, {
          x, y, z,
          scale, opacity,
          rotationY: Math.cos(angle) * -25,
          rotationZ: 0,
          filter: `brightness(${brightness}%)`,
          duration: 0.6,
          ease: 'power2.out',
          zIndex: Math.round((distanceFromFront + 1) * 100),
          overwrite: 'auto'
        });
      }
    });
  }, [hoveredIndex]);

  useEffect(() => {
    const PI2 = Math.PI * 2;

    const handleMouseDown = (e) => {
      if (!isRevealed || isAnimating) return;
      
      gsap.killTweensOf(dragRef.current);
      
      dragRef.current.isDragging = true;
      const x = e.clientX || e.touches?.[0].clientX;
      dragRef.current.startX = x;
      dragRef.current.currentX = x;
      dragRef.current.hasMoved = false;
    };

    const handleMouseMove = (e) => {
      if (!dragRef.current.isDragging) return;
      const x = e.clientX || e.touches?.[0].clientX;
      const deltaX = x - dragRef.current.currentX;
      
      if (Math.abs(x - dragRef.current.startX) > 5) {
        dragRef.current.hasMoved = true;
      }
      
      dragRef.current.currentX = x;
      dragRef.current.targetRotation += deltaX * 0.0035;
    };

    const handleMouseUp = () => {
      if (!dragRef.current.isDragging) return;
      dragRef.current.isDragging = false;
      
      if (dragRef.current.hasMoved) {
        const anglePerStep = PI2 / TOTAL_BOOKS;
        
        dragRef.current.targetRotation %= PI2;
        dragRef.current.currentRotation %= PI2;

        const snapped = Math.round((dragRef.current.targetRotation - Math.PI / 2) / anglePerStep) * anglePerStep + Math.PI / 2;
        
        gsap.to(dragRef.current, {
          targetRotation: snapped,
          duration: 0.9,
          ease: 'power3.out',
          overwrite: true
        });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      container.addEventListener('touchstart', handleMouseDown, { passive: false });
      window.addEventListener('touchmove', handleMouseMove, { passive: false });
      window.addEventListener('touchend', handleMouseUp);
    }

    let raf;
    const tick = () => {
      const isVisible = isRevealed || isAnimating;
      
      if (isVisible) {
        const lerp = 0.12;
        const prevRot = dragRef.current.currentRotation;
        dragRef.current.currentRotation += (dragRef.current.targetRotation - dragRef.current.currentRotation) * lerp;
        dragRef.current.velocity = dragRef.current.currentRotation - prevRot;

        if (isRevealed) {
          const rotDiff = Math.abs(dragRef.current.currentRotation - dragRef.current.lastUpdateRotation);
          if (rotDiff > 0.0005 || dragRef.current.lastUpdateRevealed !== true) {
            updatePositions(dragRef.current.currentRotation, true, isAnimating);
            dragRef.current.lastUpdateRotation = dragRef.current.currentRotation;
            dragRef.current.lastUpdateRevealed = true;
          }

          if (Math.abs(dragRef.current.velocity) < 0.08) {
            let normalized = dragRef.current.currentRotation % PI2;
            let idx = Math.round(((Math.PI / 2 - normalized) / PI2) * TOTAL_BOOKS) % TOTAL_BOOKS;
            if (idx < 0) idx += TOTAL_BOOKS;
            if (idx >= 0 && idx < TOTAL_BOOKS) {
              setActiveIndex(prev => prev !== idx ? idx : prev);
            }
          }
        } else {
          if (dragRef.current.lastUpdateRevealed !== false) {
             gsap.killTweensOf(itemsRef.current);
             updatePositions(0, false, false);
             dragRef.current.lastUpdateRevealed = false;
          }
        }
      } else {
        if (dragRef.current.lastUpdateRevealed !== false) {
          gsap.killTweensOf(itemsRef.current);
          updatePositions(0, false, false);

          dragRef.current.currentRotation = 0;
          dragRef.current.targetRotation = 0;
          dragRef.current.lastUpdateRotation = -999;
          dragRef.current.lastUpdateRevealed = false;
        }
        // The stack opens like a hand of cards as it scrolls in, wider when the pointer is near
        const fan = fanRef.current;
        const box = containerRef.current?.getBoundingClientRect();
        if (box && box.bottom > 0 && box.top < window.innerHeight) {
          const arrived = Math.min(1, Math.max(0, (window.innerHeight * 0.95 - box.top) / (window.innerHeight * 0.8)));
          const target = arrived * (fan.pointer ? 1.12 : 0.72);
          fan.now += (target - fan.now) * 0.09;
          fan.lean += ((fan.pointer ? fan.pointer.x : 0) - fan.lean) * 0.09;
          if (Math.abs(fan.now + fan.lean * 0.5 - fan.drawn) > 0.004) {
            fan.drawn = fan.now + fan.lean * 0.5;
            updatePositions(0, false, false);
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (container) {
        container.removeEventListener('mousedown', handleMouseDown);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
        container.removeEventListener('touchstart', handleMouseDown);
        window.removeEventListener('touchmove', handleMouseMove);
        window.removeEventListener('touchend', handleMouseUp);
      }
    };
  }, [isRevealed, isAnimating, updatePositions]);

  // ─── Timelines ─────────────────────────────────────────────────────
  const runRevealSequence = (index = activeIndex) => {
    if (isAnimating) return;
    setActiveIndex(index);
    const initialRotation = getRotationForIndex(index);
    dragRef.current.currentRotation = initialRotation;
    dragRef.current.targetRotation = initialRotation;
    dragRef.current.lastUpdateRotation = -999;
    dragRef.current.lastUpdateRevealed = null;

    setIsAnimating(true);
    setIsRevealed(true);

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false)
    });

    // 0.6s Bloom Delay (Faster)
    tl.to({}, { duration: 0.6 }); 

    tl.set(notchRef.current, { visibility: 'visible' });
    tl.to(notchRef.current, {
      opacity: 1, scaleX: 1,
      duration: 0.6,
      ease: 'expo.out'
    });

    tl.to(notchContentRefs.current.title, { opacity: 1, y: 0, duration: 0.4 }, "-=0.2");
    tl.to(notchContentRefs.current.descLines, {
      opacity: 1, y: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: 'power2.out'
    }, "-=0.3");
    tl.to([notchContentRefs.current.right, notchContentRefs.current.close], {
      opacity: 1,
      duration: 0.4
    }, "-=0.2");
  };

  const runHideSequence = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsRevealed(false);
        gsap.delayedCall(0.5, () => setIsAnimating(false));
      }
    });

    tl.to([
      notchContentRefs.current.close,
      notchContentRefs.current.right,
      notchContentRefs.current.title,
      notchContentRefs.current.descLines
    ], {
      opacity: 0, y: 20,
      duration: 0.3,
      stagger: 0.05
    });

    tl.to(notchRef.current, {
      scaleX: 0.5, opacity: 0,
      duration: 0.4,
      ease: 'expo.in'
    }, "-=0.1");
    tl.set(notchRef.current, { visibility: 'hidden' });
  };

  const handleBookClick = (index) => {
    if (!isRevealed) {
      runRevealSequence(index);
    } else if (!isAnimating) {
      // Stop any active snapping/dragging logic
      gsap.killTweensOf(dragRef.current);
      
      // Force clean values to prevent long paths
      dragRef.current.targetRotation %= PI2;
      dragRef.current.currentRotation %= PI2;

      const target = getRotationForIndex(index);
      let diff = target - dragRef.current.targetRotation;
      
      while (diff > Math.PI) diff -= PI2;
      while (diff < -Math.PI) diff += PI2;
      
      gsap.to(dragRef.current, {
        targetRotation: dragRef.current.targetRotation + diff,
        duration: 0.8,
        ease: 'power3.out',
        overwrite: true
      });
    }
  };

  const step = (direction) => handleBookClick((activeIndex + direction + TOTAL_BOOKS) % TOTAL_BOOKS);

  const followPointer = (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    fanRef.current.pointer = { x: ((event.clientX - box.left) / box.width - 0.5) * 2 };
  };

  const splitText = (text) => {
    const words = text.split(' ');
    const lines = [];
    for (let i = 0; i < words.length; i += 12) {
      lines.push(words.slice(i, i + 12).join(' '));
    }
    return lines;
  };

  return (
    <section className={`section circular-carousel-section ${isRevealed ? 'is-open' : ''}`}>
      <PaintTitle first="book" last="gallery" />

      <div
        className="carousel-container"
        ref={containerRef}
        onPointerMove={followPointer}
        onPointerLeave={() => { fanRef.current.pointer = null; }}
      >
        <div className="carousel-wheel">
          {BOOKS.map((book, i) => (
            <div
              key={book.id}
              ref={(el) => (itemsRef.current[i] = el)}
              className={`book-item ${activeIndex === i && isRevealed ? 'active' : ''} ${isRevealed ? '' : 'stacked'}`}
              onClick={() => handleBookClick(i)}
              onMouseEnter={() => !isRevealed && setHoveredIndex(i)}
              onMouseLeave={() => !isRevealed && setHoveredIndex(null)}
            >
              <img {...imageProps(book.cover, '(max-width: 768px) 360px, 540px')} alt={book.title} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>

        <div
          ref={notchRef}
          className={`info-notch ${isRevealed ? 'info-notch--visible' : ''}`}
        >
          <button
            ref={(el) => (notchContentRefs.current.close = el)}
            className="notch-close-btn"
            aria-label="Close the book gallery"
            onClick={runHideSequence}
          >
            <X size={18} />
          </button>

          <div className="notch-content-left">
            <div
              ref={(el) => (notchContentRefs.current.title = el)}
              className="notch-title"
              style={{ transform: 'translateY(20px)' }}
            >
              {BOOKS[activeIndex]?.title}
            </div>
            <div className="notch-desc">
              {splitText(BOOKS[activeIndex]?.desc || "").map((line, idx) => (
                <span
                  key={idx}
                  ref={(el) => (notchContentRefs.current.descLines[idx] = el)}
                  className="notch-desc-line"
                  style={{ transform: 'translateY(20px)' }}
                >
                  {line}
                </span>
              ))}
            </div>
          </div>

          <div
            ref={(el) => (notchContentRefs.current.right = el)}
            className="notch-content-right"
          >
            <button type="button" className="notch-step" aria-label="Previous book" onClick={() => step(-1)}><ChevronLeft size={20} /></button>
            <button type="button" className="notch-step" aria-label="Next book" onClick={() => step(1)}><ChevronRight size={20} /></button>
            <Link href={`/project/${BOOKS[activeIndex]?.slug}`} className="notch-btn">
              Read More
            </Link>
          </div>
        </div>
      </div>

      <div className={`reveal-trigger ${isRevealed ? 'reveal-trigger--hidden' : ''}`}>
        <button className="click-reveal-btn" onClick={() => runRevealSequence()}>
          <div className="mouse-indicator"></div>
          <span>Click to Reveal</span>
        </button>
      </div>
    </section>
  );
};

export default CircularBookCarousel;
