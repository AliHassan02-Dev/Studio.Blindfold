'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';

export default function GalleryModal({ data, index, rotation, onClose }) {
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0, height: 0 });
  const [ready, setReady] = useState(false);
  const overlayRef = useRef(null);
  const imgContainerRef = useRef(null);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const originalImgRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const activeItem = document.querySelector(`.gallery-item[data-index="${index}"]`);
    const activeImg = activeItem?.querySelector('.gallery-image');
    
    if (activeItem && activeImg) {
      const rect = activeImg.getBoundingClientRect();
      setPosition({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height
      });
      
      originalImgRef.current = activeImg;
      activeImg.style.visibility = 'hidden';
      
      setTimeout(() => setReady(true), 50);
    }
  }, [index]);

  useEffect(() => {
    if (!ready || !imgContainerRef.current) return;

    const tl = gsap.timeline();

    tl.set(overlayRef.current, { opacity: 1, pointerEvents: 'all' })
      .add(() => overlayRef.current.classList.add('active'))
      .set(imgContainerRef.current, { 
        top: position.top, 
        left: position.left,
        width: position.width,
        height: position.height,
        opacity: 1,
        rotation: rotation
      })
      .to(imgContainerRef.current, {
        top: '10%',
        rotation: rotation * 0.5,
        duration: 0.4,
        ease: 'power3.out'
      })
      .to(imgContainerRef.current, {
        left: '5%',
        width: '45%',
        height: '80%',
        rotation: 0,
        duration: 0.5,
        ease: 'power3.inOut'
      })
      .fromTo(contentRef.current,
        { x: 80, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo('.gallery-content-year',
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' },
        '-=0.3'
      );

    if (titleRef.current) {
      const text = titleRef.current.textContent;
      titleRef.current.innerHTML = text.split('').map(char => 
        char === ' ' ? '<span class="char">&nbsp;</span>' : `<span class="char">${char}</span>`
      ).join('');
      
      gsap.fromTo(titleRef.current.querySelectorAll('.char'),
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, stagger: 0.02, ease: 'power3.out' }
      );
    }

    if (descRef.current) {
      const words = descRef.current.textContent.split(' ');
      descRef.current.innerHTML = words.map(word => `<span class="word">${word}</span>`).join(' ');
      
      gsap.fromTo(descRef.current.querySelectorAll('.word'),
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.25, stagger: 0.03, ease: 'power2.out' }
      );
    }

    gsap.fromTo('.read-more-btn',
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
    );

    const handleMouseMove = (e) => {
      if (!imgContainerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPos = (clientX / innerWidth) - 0.5;
      const yPos = (clientY / innerHeight) - 0.5;
      
      gsap.to(imgContainerRef.current, {
        rotateY: xPos * 20,
        rotateX: -yPos * 20,
        duration: 0.6,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      tl.kill();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [ready, rotation]);

  const handleClose = () => {
    const tl = gsap.timeline();
    
    tl.to(contentRef.current, { x: 40, opacity: 0, duration: 0.2 })
      .to(imgContainerRef.current, {
        left: '5%',
        top: '10%',
        width: '45%',
        height: '80%',
        rotation: rotation * 0.5,
        duration: 0.4,
        ease: 'power3.inOut'
      }, 'reverse')
      .to(imgContainerRef.current, {
        left: position.left,
        top: position.top,
        width: position.width,
        height: position.height,
        rotation: rotation,
        duration: 0.45,
        ease: 'power3.inOut'
      }, 'reverse2')
      .set(originalImgRef.current, { visibility: 'visible' })
      .set(imgContainerRef.current, { opacity: 0, duration: 0 })
      .to(overlayRef.current, { 
        opacity: 0, 
        duration: 0.2,
        onComplete: () => {
          overlayRef.current.classList.remove('active');
          onClose();
        }
      });
  };

  return (
    <div className="gallery-overlay" ref={overlayRef} onClick={handleClose}>
      <div 
        className="gallery-modal-img-container" 
        ref={imgContainerRef}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={data.url} alt="" className="gallery-modal-img" />
      </div>
      
      <div className="gallery-modal-info" ref={contentRef} onClick={(e) => e.stopPropagation()}>
        <button className="gallery-modal-close" onClick={handleClose}>×</button>
        <span className="gallery-content-year">{data.year}</span>
        <h3 className="gallery-content-title" ref={titleRef}>{data.title}</h3>
        <span className="gallery-content-category">{data.category}</span>
        <p className="gallery-content-desc" ref={descRef}>{data.description}</p>
        <button className="read-more-btn" onClick={(e) => { e.stopPropagation(); router.push(`/project/${data.slug}`); handleClose(); }}>
          <span>Read More</span>
        </button>
      </div>
    </div>
  );
}
