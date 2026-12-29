'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePathname } from 'next/navigation';

// The "View project" bubble that follows the pointer over a piece of work
const CustomCursor = ({ isGalleryHovered, activeGalleryItem }) => {
  const viewCursorRef = useRef(null);
  // Mirror prop into a ref so mousemove listener never needs to be re-mounted
  const isGalleryHoveredRef = useRef(isGalleryHovered);
  const pathname = usePathname();
  const isProjectPage = pathname.startsWith('/project');

  // Keep the ref in sync with the prop without re-mounting any effect
  useEffect(() => {
    isGalleryHoveredRef.current = isGalleryHovered;
  }, [isGalleryHovered]);

  // Set initial position off-screen so the cursor never snaps from 0,0 on mount
  useEffect(() => {
    if (viewCursorRef.current) {
      gsap.set(viewCursorRef.current, { x: -300, y: -300, xPercent: -50, yPercent: -50 });
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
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
    <div
      ref={viewCursorRef}
      className={`view-cursor ${isGalleryHovered && activeGalleryItem === null && !isProjectPage ? 'view-cursor--visible' : ''}`}
    >
      <span>View Project</span>
    </div>
  );
};

export default CustomCursor;
