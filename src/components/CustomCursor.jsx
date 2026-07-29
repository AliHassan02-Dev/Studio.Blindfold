'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePathname } from 'next/navigation';

class TrailParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 1.5;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = 1.0;
    this.decay = Math.random() * 0.02 + 0.015;
    this.radius = Math.random() * 1.5 + 0.8;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= this.decay;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.life);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

const CustomCursor = ({ isGalleryHovered, activeGalleryItem }) => {
  const canvasRef = useRef(null);
  const viewCursorRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: -100, y: -100, isMoving: false });
  // Mirror prop into a ref so mousemove listener never needs to be re-mounted
  const isGalleryHoveredRef = useRef(isGalleryHovered);
  const pathname = usePathname();
  const isProjectPage = pathname.startsWith('/project');

  // Keep the ref in sync with the prop without re-mounting any effect
  useEffect(() => {
    isGalleryHoveredRef.current = isGalleryHovered;
  }, [isGalleryHovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const setDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setDimensions();
    window.addEventListener('resize', setDimensions);

    let rafId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (mouseRef.current.isMoving) {
        for (let i = 0; i < 3; i++) {
          particlesRef.current.push(
            new TrailParticle(
              mouseRef.current.x + (Math.random() - 0.5) * 10,
              mouseRef.current.y + (Math.random() - 0.5) * 10
            )
          );
        }
        mouseRef.current.isMoving = false;
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.update();
        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
        } else {
          p.draw(ctx);
        }
      }

      rafId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', setDimensions);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Set initial position off-screen so the cursor never snaps from 0,0 on mount
  useEffect(() => {
    if (viewCursorRef.current) {
      gsap.set(viewCursorRef.current, { x: -300, y: -300, xPercent: -50, yPercent: -50 });
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.isMoving = true;

      if (!viewCursorRef.current) return;

      if (isGalleryHoveredRef.current) {
        // Smooth follow when hovered
        gsap.to(viewCursorRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      } else {
        // Snap instantly when not hovered so it's always in position for reveal
        gsap.set(viewCursorRef.current, { x: e.clientX, y: e.clientY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []); // stable — no longer depends on isGalleryHovered

  return (
    <>
      <canvas 
        ref={canvasRef} 
        className={`cursor-blob ${isGalleryHovered || activeGalleryItem !== null || isProjectPage ? 'cursor-blob--hidden' : ''}`} 
      />
      <div 
        ref={viewCursorRef} 
        className={`view-cursor ${isGalleryHovered && activeGalleryItem === null && !isProjectPage ? 'view-cursor--visible' : ''}`}
      >
        <span>View Project</span>
      </div>
    </>
  );
};

export default CustomCursor;
