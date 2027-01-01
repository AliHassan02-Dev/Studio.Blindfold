'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './Header.css';

const WORK_LINKS = [
  { to: '/work/websites', label: 'Web & Apps' },
  { to: '/work/book-covers', label: 'Book Design & Publishing' },
  { to: '/work/video-animations', label: '2D-3D Video Animations' },
  { to: '/work/logos-brandings', label: 'Logo/Branding' },
];

const LINKS = [
  { to: '/work/websites', label: 'Work', under: '/work' },
  { to: '/services', label: 'Services', under: '/services' },
  { to: '/about', label: 'About' },
  { to: '/authors', label: 'For Authors' },
  { to: '/contact', label: 'Contact' },
];

// The word rolls up and its copy follows from below
const Roll = ({ children }) => (
  <span className="roll">
    <span>{children}</span>
    <span aria-hidden="true">{children}</span>
  </span>
);

const Header = () => {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [overHero, setOverHero] = useState(true);
  const [isWorkOpen, setIsWorkOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closing = useRef(0);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);

  // The homepage opens with the big logo, so the small one waits until that has scrolled away
  useEffect(() => {
    const update = () => setOverHero(window.scrollY < window.innerHeight * 0.55);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsWorkOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const opener = toggleRef.current;
    const onKey = (event) => { if (event.key === 'Escape') setIsMenuOpen(false); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [isMenuOpen]);

  const showWork = () => { clearTimeout(closing.current); setIsWorkOpen(true); };
  const hideWork = () => { clearTimeout(closing.current); closing.current = setTimeout(() => setIsWorkOpen(false), 160); };
  useEffect(() => () => clearTimeout(closing.current), []);

  const isHere = ({ to, under }) => (under ? pathname?.startsWith(under) : pathname === to);

  return (
    <header className={`site-header ${isHome && overHero ? 'is-over-hero' : ''}`}>
      {/* This bar inverts whatever passes under it, so it can be read over any picture */}
      <div className="site-header__bar">
        <Link href="/" className="site-header__logo">
          <img src="/assets/real/logo.svg" alt="Studio Blindfold Logo" />
        </Link>
        <p className="site-header__what">Independent creative &amp; digital studio</p>
        <nav className="site-header__nav" aria-label="Main">
          {LINKS.map((link) => {
            const isWork = link.label === 'Work';
            return (
              <Link
                key={link.to}
                href={link.to}
                className={`nav-link ${isHere(link) ? 'is-here' : ''}`}
                aria-current={isHere(link) ? 'page' : undefined}
                {...(isWork && { onMouseEnter: showWork, onMouseLeave: hideWork, onFocus: showWork, onBlur: hideWork })}
              >
                <Roll>{link.label}</Roll>
              </Link>
            );
          })}
        </nav>
        <Link href="/contact" className="cta-btn"><Roll>Get started</Roll></Link>
        <button type="button" className="mobile-menu-toggle" ref={toggleRef} aria-expanded={isMenuOpen} aria-controls="site-menu" onClick={() => setIsMenuOpen(true)}>
          Menu
        </button>
      </div>

      <div className={`site-header__work ${isWorkOpen ? 'is-open' : ''}`} onMouseEnter={showWork} onMouseLeave={hideWork} onFocus={showWork} onBlur={hideWork}>
        {WORK_LINKS.map((link) => <Link key={link.to} href={link.to} className="dropdown-link">{link.label}</Link>)}
      </div>

      <div className={`mobile-menu-overlay ${isMenuOpen ? 'is-open' : ''}`} id="site-menu" inert={!isMenuOpen} data-lenis-prevent>
        <div className="mobile-menu-top">
          <img src="/assets/real/logo.svg" alt="" />
          <button type="button" className="mobile-menu-close" ref={closeRef} onClick={() => setIsMenuOpen(false)}>Close</button>
        </div>
        <nav className="mobile-menu-links" aria-label="Menu">
          <Link href="/" className="mobile-nav-link">Home</Link>
          <Link href="/services" className="mobile-nav-link">Services</Link>
          <Link href="/about" className="mobile-nav-link">About</Link>
          <Link href="/authors" className="mobile-nav-link">For Authors</Link>
          <Link href="/contact" className="mobile-nav-link">Contact</Link>
          <div className="mobile-work-links">
            <p>Our work</p>
            {WORK_LINKS.map((link) => <Link key={link.to} href={link.to} className="mobile-sub-link">{link.label}</Link>)}
          </div>
        </nav>
        <Link href="/contact" className="ty-btn ty-btn--primary mobile-menu-cta">Start a project</Link>
      </div>
    </header>
  );
};

export default Header;
