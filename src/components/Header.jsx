import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import './Header.css';

const workLinks = [
  { to: '/brand-identity-design', label: 'Brand Identity' },
  { to: '/work/websites', label: 'Websites' },
  { to: '/work/book-covers', label: 'Book Covers' },
  { to: '/work/video-animations', label: 'Video Animations' },
  { to: '/work/logos-brandings', label: 'Logos / Brandings' },
];

const Header = () => {
  const [isStickyVisible, setIsStickyVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileWorksOpen, setIsMobileWorksOpen] = useState(false);
  const location = useLocation();
  const stickyRef = useRef(null);
  const contentRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobilePanelRef = useRef(null);
  const mobileMenuItemsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      let threshold = 500;

      if (location.pathname === '/') {
        const videoWrap = document.querySelector('.video-wrap');
        if (videoWrap) {
          threshold = videoWrap.getBoundingClientRect().top + window.scrollY + videoWrap.offsetHeight;
        } else {
          threshold = window.innerHeight;
        }
      }

      setIsStickyVisible(window.scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!stickyRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      if (isStickyVisible) {
        gsap.to(stickyRef.current, {
          scaleX: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power4.out',
        });

        const elements = contentRef.current.children;
        gsap.fromTo(
          elements,
          { y: -15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.05,
            ease: 'power3.out',
            delay: 0.2,
          }
        );
      } else {
        const elements = contentRef.current.children;
        gsap.killTweensOf(elements);
        gsap.to(elements, { opacity: 0, y: -10, duration: 0.2, overwrite: true });

        gsap.to(stickyRef.current, {
          scaleX: 0.5,
          opacity: 0,
          duration: 0.4,
          ease: 'power3.inOut',
          overwrite: true
        });
      }
    });

    return () => ctx.revert();
  }, [isStickyVisible]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileWorksOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuRef.current || !mobilePanelRef.current) return;

    const items = mobileMenuItemsRef.current.filter(Boolean);

    if (isMobileMenuOpen) {
      gsap.set(mobileMenuRef.current, { pointerEvents: 'auto', display: 'block' });
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(
        mobilePanelRef.current,
        { y: -28, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'power4.out' }
      );
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, delay: 0.08, ease: 'power3.out' }
      );
    } else {
      const tl = gsap.timeline({
        onComplete: () => {
          if (mobileMenuRef.current) {
            gsap.set(mobileMenuRef.current, { pointerEvents: 'none', display: 'none' });
          }
        }
      });

      tl.to(items, {
        y: 18,
        opacity: 0,
        duration: 0.18,
        stagger: 0.03,
        ease: 'power2.in'
      })
        .to(
          mobilePanelRef.current,
          { y: -18, opacity: 0, scale: 0.98, duration: 0.25, ease: 'power2.inOut' },
          0
        )
        .to(
          mobileMenuRef.current,
          { opacity: 0, duration: 0.22, ease: 'power2.inOut' },
          0.02
        );
    }
  }, [isMobileMenuOpen]);

  const DesktopNav = () => (
    <>
      <div className="header-logo">
        <Link to="/">
          <img src="/assets/real/logo.svg" alt="Studio Blindfold Logo" />
        </Link>
      </div>
      <nav className="header-nav">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <div className="nav-dropdown-wrapper">
          <Link to="/work/websites" className="nav-link">Work</Link>
          <div className="nav-dropdown-menu">
            {workLinks.map((item) => (
              <Link key={item.to} to={item.to} className="dropdown-link">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <Link to="/contact" className="nav-link">Contact</Link>
      </nav>
      <div className="header-cta">
        <Link to="/contact" className="cta-btn">Get Started</Link>
      </div>
    </>
  );

  const MobileBar = () => (
    <>
      <div className="header-logo">
        <Link to="/">
          <img src="/assets/real/logo.svg" alt="Studio Blindfold Logo" />
        </Link>
      </div>
      <button
        type="button"
        className={`mobile-menu-toggle ${isMobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Toggle navigation menu"
        aria-expanded={isMobileMenuOpen}
        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>
    </>
  );

  return (
    <>
      <header className="static-header">
        <div className="header-container header-desktop">
          <DesktopNav />
        </div>
        <div className="header-container header-mobile">
          <MobileBar />
        </div>
      </header>

      <div className="sticky-header-wrapper">
        <div
          className="sticky-header-notch"
          ref={stickyRef}
          style={{
            opacity: 0,
            transform: 'scaleX(0.5)',
            pointerEvents: isStickyVisible ? 'auto' : 'none'
          }}
        >
          <div className="header-container header-desktop" ref={contentRef}>
            <DesktopNav />
          </div>
          <div className="header-container header-mobile">
            <MobileBar />
          </div>
        </div>
      </div>

      <div className="mobile-menu-overlay" ref={mobileMenuRef} onClick={() => setIsMobileMenuOpen(false)}>
        <div className="mobile-menu-panel" ref={mobilePanelRef} onClick={(e) => e.stopPropagation()}>
          <div className="mobile-menu-top">
            <span className="mobile-menu-kicker">Navigation</span>
            <button
              type="button"
              className="mobile-menu-close"
              aria-label="Close navigation menu"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span />
              <span />
            </button>
          </div>

          <div className="mobile-menu-links">
            <Link
              to="/"
              className="mobile-nav-link"
              ref={(el) => (mobileMenuItemsRef.current[0] = el)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="mobile-nav-link"
              ref={(el) => (mobileMenuItemsRef.current[1] = el)}
            >
              About
            </Link>

            <div
              className={`mobile-work-group ${isMobileWorksOpen ? 'is-open' : ''}`}
              ref={(el) => (mobileMenuItemsRef.current[2] = el)}
            >
              <button
                type="button"
                className="mobile-work-trigger"
                onClick={() => setIsMobileWorksOpen((prev) => !prev)}
              >
                <span>Work</span>
                <span className="mobile-work-icon">+</span>
              </button>
              <div className="mobile-work-links">
                {workLinks.map((item) => (
                  <Link key={item.to} to={item.to} className="mobile-sub-link">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/contact"
              className="mobile-nav-link"
              ref={(el) => (mobileMenuItemsRef.current[3] = el)}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
