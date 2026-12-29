'use client';

import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

import Loader from '../src/components/Loader';
import CustomCursor from '../src/components/CustomCursor';
import DotGrid from '../src/components/DotGrid';
import Header from '../src/components/Header';
import PageTransition from '../src/components/PageTransition';
import WhatsAppChat from '../src/components/WhatsAppChat';
import { LayoutProvider } from '../src/context/LayoutContext';
import { markArrived, startAtTop } from '../src/utils/scroll';
import { contactEventForLink, track } from '../src/utils/track';

gsap.registerPlugin(ScrollTrigger);

export default function ClientLayout({ children }) {
  const [loaded, setLoaded] = useState(false);
  const [activeGalleryItem, setActiveGalleryItem] = useState(null);
  const [isGalleryHovered, setIsGalleryHovered] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsGalleryHovered(false);
    if (typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else if (typeof window !== 'undefined') {
      startAtTop();
    }

    markArrived();

    // Auto-dismiss loader after short delay as a safeguard
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 400);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Record clicks on every contact link: contact page, WhatsApp, email and phone
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href]');
      const name = link && contactEventForLink(link);
      if (!name) return;
      track(name, {
        page: window.location.pathname,
        placement: link.dataset.cta || (link.closest('header, .sticky-header-wrapper, .mobile-menu-overlay') ? 'header' : link.closest('footer') ? 'footer' : 'page'),
      });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Prevent scroll when gallery modal is open
  useEffect(() => {
    document.body.style.overflow = activeGalleryItem !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeGalleryItem]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
    });

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);

    gsap.utils.toArray('.anim-fade-up').forEach((elem) => {
      gsap.fromTo(
        elem,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: elem, start: 'top 85%' },
        }
      );
    });

    const splitTextElements = document.querySelectorAll(
      '.services-label, .services-subtitle'
    );
    splitTextElements.forEach((elem) => {
      if (elem.dataset.splitDone) return;
      const text = elem.innerText;
      elem.innerHTML = text
        .split('')
        .map((char) =>
          char === ' '
            ? '<span class="char">&nbsp;</span>'
            : `<span class="char">${char}</span>`
        )
        .join('');
      elem.dataset.splitDone = 'true';

      const chars = elem.querySelectorAll('.char');
      gsap.fromTo(
        chars,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.02,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          },
        }
      );
    });

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const layoutContextValue = {
    loaded,
    setLoaded,
    activeGalleryItem,
    setActiveGalleryItem,
    isGalleryHovered,
    setIsGalleryHovered,
  };

  return (
    <LayoutProvider value={layoutContextValue}>
      <div className="layout-container">
        <DotGrid />
        <Loader loaded={loaded} />

        <CustomCursor
          isGalleryHovered={isGalleryHovered}
          activeGalleryItem={activeGalleryItem}
        />

        <Header />

        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={pathname}>{children}</PageTransition>
        </AnimatePresence>

        <WhatsAppChat />
      </div>
    </LayoutProvider>
  );
}
