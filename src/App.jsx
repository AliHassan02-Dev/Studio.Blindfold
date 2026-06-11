import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';

// Components
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Home from './components/Home';
import ProjectDetails from './components/ProjectDetails';
import Header from './components/Header';
import WebsitesPage from './components/WebsitesPage';
import BookCoversPage from './components/BookCoversPage';
import VideoAnimationsPage from './components/VideoAnimationsPage';
import LogosPage from './components/LogosPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import PageTransition from './components/PageTransition';
// import WhatsAppChat from './components/WhatsAppChat';
import ThankYouPage from './components/ThankYouPage';
import { Routes, Route, useLocation } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeGalleryItem, setActiveGalleryItem] = useState(null);
  const [isGalleryHovered, setIsGalleryHovered] = useState(false);
  const location = useLocation();
  const { pathname, hash } = location;

  useEffect(() => {
    setIsGalleryHovered(false);

    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  // Prevent scroll when gallery modal is open
  useEffect(() => {
    document.body.style.overflow = activeGalleryItem !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeGalleryItem]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
    });
    
    const onTick = (time) => { lenis.raf(time * 1000); };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);

    gsap.utils.toArray('.anim-fade-up').forEach((elem) => {
      gsap.fromTo(elem,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: elem, start: 'top 85%' }
        }
      );
    });

    const splitTextElements = document.querySelectorAll('.services-label, .services-subtitle');
    splitTextElements.forEach(elem => {
      if (elem.dataset.splitDone) return;
      const text = elem.innerText;
      elem.innerHTML = text.split('').map(char => 
        char === ' ' ? '<span class="char">&nbsp;</span>' : `<span class="char">${char}</span>`
      ).join('');
      elem.dataset.splitDone = "true";
      
      const chars = elem.querySelectorAll('.char');
      gsap.fromTo(chars, 
        { y: 50, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 0.8, stagger: 0.02, ease: 'power3.out',
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          }
        }
      );
    });

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="layout-container">
      <Loader loaded={loaded} />
      
      <CustomCursor 
        isGalleryHovered={isGalleryHovered} 
        activeGalleryItem={activeGalleryItem} 
      />

      <Header />

      <AnimatePresence mode="wait" initial={false}>
        <PageTransition key={pathname}>
          <Routes location={location}>
            <Route 
              path="/" 
              element={
                <Home 
                  setLoaded={setLoaded}
                  activeGalleryItem={activeGalleryItem}
                  setActiveGalleryItem={setActiveGalleryItem}
                  setIsGalleryHovered={setIsGalleryHovered}
                />
              } 
            />
            <Route 
              path="/project/:slug" 
              element={
                <ProjectDetails 
                  setActiveGalleryItem={setActiveGalleryItem} 
                  setLoaded={setLoaded}
                />
              } 
            />
            <Route path="/about" element={<AboutPage setLoaded={setLoaded} />} />
            <Route path="/contact" element={<ContactPage setLoaded={setLoaded} />} />
            <Route 
              path="/work/websites" 
              element={
                <WebsitesPage 
                  activeGalleryItem={activeGalleryItem}
                  setActiveGalleryItem={setActiveGalleryItem}
                  setIsGalleryHovered={setIsGalleryHovered}
                  setLoaded={setLoaded}
                />
              } 
            />
            <Route path="/work/book-covers" element={<BookCoversPage setLoaded={setLoaded} />} />
            <Route path="/work/video-animations" element={<VideoAnimationsPage setLoaded={setLoaded} />} />
            <Route 
              path="/work/logos" 
              element={
                <LogosPage
                  activeGalleryItem={activeGalleryItem}
                  setActiveGalleryItem={setActiveGalleryItem}
                  setIsGalleryHovered={setIsGalleryHovered}
                  setLoaded={setLoaded}
                />
              } 
            />
            <Route 
              path="/work/brandings" 
              element={
                <LogosPage
                  activeGalleryItem={activeGalleryItem}
                  setActiveGalleryItem={setActiveGalleryItem}
                  setIsGalleryHovered={setIsGalleryHovered}
                  setLoaded={setLoaded}
                />
              } 
            />
            <Route 
              path="/work/logos-brandings" 
              element={
                <LogosPage
                  activeGalleryItem={activeGalleryItem}
                  setActiveGalleryItem={setActiveGalleryItem}
                  setIsGalleryHovered={setIsGalleryHovered}
                  setLoaded={setLoaded}
                />
              } 
            />
            <Route
              path="/thank-you"
              element={<ThankYouPage setLoaded={setLoaded} />}
            />
          </Routes>
        </PageTransition>
      </AnimatePresence>

      {/* WhatsApp floating chat — visible on all pages */}
      {/* <WhatsAppChat /> */}
    </div>
  );
}
