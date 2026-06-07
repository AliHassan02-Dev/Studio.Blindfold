import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { projectsData } from '../data/projectsData';
import './ProjectDetails.css';
import useSEOMeta from '../hooks/useSEOMeta';

const HOVER_RADIUS    = 220;
const FULL_RADIUS     = 3000;
const SWAP_THRESHOLD  = 1600;

const ProjectDetails = ({ setActiveGalleryItem, setLoaded }) => {
  const { slug } = useParams();
  const project = projectsData.find(p => p.slug === slug);
  const navigate = useNavigate();
  const goBackToProjects = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate('/work/logos-brandings');
  };

  useSEOMeta({
    title: project ? `${project.projectName} | ${project.service} Portfolio — Studio Blindfold` : 'Project Not Found | Studio Blindfold',
    description: project ? `${project.projectName} — ${project.projectDescription} Strategic design and development by Studio Blindfold.` : 'Project not found.',
    canonical: project ? `https://studioblindfold.com/project/${project.slug}` : 'https://studioblindfold.com/',
  });

  const imageWrapRef = useRef(null);
  const revealLayerRef = useRef(null);
  const cursorBubbleRef = useRef(null);
  const textRingRef = useRef(null);
  const turbulenceRef = useRef(null);
  const maskCircleRef = useRef(null);
  const rafRef = useRef(null);

  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const radiusTarget = useRef(0);
  const radiusCurrent = useRef(0);

  const isHoveringRef  = useRef(false);
  const isAnimatingRef = useRef(false);

  const [isHovering,  setIsHovering]  = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const images = React.useMemo(() => {
    if (!project) return [];
    if (project.hasBeforeAfter) {
      return [project.projectImage.before, project.projectImage.after];
    }
    if (typeof project.projectImage === 'string') {
      return [project.projectImage];
    }
    return Object.values(project.projectImage);
  }, [project]);

  const currentIndexRef = useRef(0);
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    if (!images.length) return;
    const preload = new Image();
    preload.decoding = 'async';
    preload.src = images[(currentIndex + 1) % images.length];
  }, [currentIndex, images]);

  const notchRef = useRef(null);
  const notchBtnRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);

  useEffect(() => {
    setActiveGalleryItem(null);
    window.scrollTo(0, 0);

    if (!project) return;

    let timer;
    if (setLoaded) {
      timer = setTimeout(() => setLoaded(true), 400);
    }

    let tl;
    const ctx = gsap.context(() => {
      tl = gsap.timeline({ delay: 0.4 });

      tl.fromTo(imageWrapRef.current, 
        { 
          clipPath: 'inset(0 50% 0 50%)',
          webkitClipPath: 'inset(0 50% 0 50%)',
          scale: 1.1,
          opacity: 0
        },
        {
          clipPath: 'inset(0 0% 0 0%)',
          webkitClipPath: 'inset(0 0% 0 0%)',
          scale: 1,
          opacity: 1,
          duration: 1.4,
          ease: 'expo.inOut',
          force3D: true
        }
      );

      tl.fromTo(notchRef.current,
        {
          opacity: 0,
          scaleX: 0,
          xPercent: -50,
          filter: 'blur(15px)'
        },
        {
          opacity: 1,
          scaleX: 1,
          xPercent: -50,
          filter: 'blur(0px)',
          duration: 1.4,
          ease: 'power4.out'
        }, 
        '-=0.8'
      );

      if (titleRef.current) {
        tl.fromTo(titleRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'all'
          }, 
          '-=1.0'
        );
      }

      if (descRef.current) {
        const lines = descRef.current.querySelectorAll('.desc-line');
        tl.fromTo(lines,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: 'power3.out'
          }, 
          '-=0.9'
        );
      }

      tl.fromTo(notchBtnRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out'
        }, 
        '-=0.8'
      );
    });

    return () => {
      ctx.revert();
      if (timer) clearTimeout(timer);
    };
  }, [project, setLoaded]);

  useEffect(() => {
    if (!textRingRef.current || !project) return;
    const text = project.hasBeforeAfter ? 'REVEAL AFTER  •  BEFORE REVEAL  •  ' : 'NEXT VERSION  •  PREVIOUS   •  ';
    const chars = text.split('');
    const total = chars.length;
    textRingRef.current.innerHTML = chars
      .map((ch, i) => {
        const angle = (360 / total) * i;
        return `<span style="position:absolute;transform:rotate(${angle}deg) translateY(-44px);transform-origin:0 0;left:50%;top:50%;font-size:9px;font-weight:800;letter-spacing:0.04em;">${ch}</span>`;
      })
      .join('');
    gsap.to(textRingRef.current, { rotation: 360, duration: 14, repeat: -1, ease: 'none' });
  }, [project]);

  useEffect(() => {
    const wrap = imageWrapRef.current;
    const revealLayer = revealLayerRef.current;
    const bubble = cursorBubbleRef.current;
    const turbulence = turbulenceRef.current;
    const maskCircle = maskCircleRef.current;
    if (!wrap || !revealLayer || !bubble || !project) return;

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      target.current.x = e.clientX - rect.left;
      target.current.y = e.clientY - rect.top;
    };

    const onEnter = () => {
      isHoveringRef.current = true;
      setIsHovering(true);
      if (!isAnimatingRef.current) radiusTarget.current = HOVER_RADIUS;
    };

    const onLeave = () => {
      isHoveringRef.current = false;
      setIsHovering(false);
      if (!isAnimatingRef.current) radiusTarget.current = 0;
    };

    const onClick = () => {
      if (isAnimatingRef.current || images.length < 2) return; 
      isAnimatingRef.current = true;
      setIsAnimating(true);
      radiusTarget.current = FULL_RADIUS;
    };

    wrap.addEventListener('mousemove', onMove);
    wrap.addEventListener('mouseenter', onEnter);
    wrap.addEventListener('mouseleave', onLeave);
    wrap.addEventListener('click', onClick);

    const lerp = (a, b, t) => a + (b - a) * t;
    const startTime = performance.now();

    const tick = (now) => {
      current.current.x = lerp(current.current.x, target.current.x, 0.07);
      current.current.y = lerp(current.current.y, target.current.y, 0.07);

      const ease = isAnimatingRef.current ? 0.055 : 0.09;
      radiusCurrent.current = lerp(radiusCurrent.current, radiusTarget.current, ease);

      const cx = current.current.x;
      const cy = current.current.y;
      const r  = radiusCurrent.current;

      if (isAnimatingRef.current && r >= SWAP_THRESHOLD) {
        const next = (currentIndexRef.current + 1) % images.length;
        setCurrentIndex(next);
        radiusCurrent.current = 0;
        radiusTarget.current  = isHoveringRef.current ? HOVER_RADIUS : 0;
        isAnimatingRef.current = false;
        setIsAnimating(false);
      }

      if (maskCircle) {
        maskCircle.setAttribute('cx', cx.toFixed(2));
        maskCircle.setAttribute('cy', cy.toFixed(2));
        maskCircle.setAttribute('r',  r.toFixed(2));
      }

      if (turbulence && r > 0.5) {
        const t   = (now - startTime) * 0.00035;
        const bfx = (0.007 + Math.sin(t * 0.55) * 0.003).toFixed(5);
        const bfy = (0.009 + Math.cos(t * 0.40) * 0.003).toFixed(5);
        turbulence.setAttribute('baseFrequency', `${bfx} ${bfy}`);
      }

      bubble.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      wrap.removeEventListener('mousemove', onMove);
      wrap.removeEventListener('mouseenter', onEnter);
      wrap.removeEventListener('mouseleave', onLeave);
      wrap.removeEventListener('click', onClick);
    };
  }, [project, images]);

  if (!project) {
    return (
      <div className="section section-project-not-found">
        <h2>Project Not Found</h2>
        <button
          type="button"
          className="project-nav-fallback"
          onClick={() => navigate('/')}
        >
          Return to Home
        </button>
      </div>
    );
  }

  const baseImgSrc   = images[currentIndex];
  const revealImgSrc = images[(currentIndex + 1) % images.length];
  
  const getLabel = (idx) => {
    if (project.hasBeforeAfter) return idx % 2 === 0 ? 'BEFORE' : 'AFTER';
    return `VERSION V${(idx % images.length) + 1}`;
  };

  const baseLabel = getLabel(currentIndex);
  const revealLabel = getLabel(currentIndex + 1);

  const splitIntoLines = (text) => {
    const words = text.split(' ');
    const lines = [];
    let currentLine = [];
    const maxWordsPerLine = 12;

    words.forEach(word => {
      currentLine.push(word);
      if (currentLine.length >= maxWordsPerLine) {
        lines.push(currentLine.join(' '));
        currentLine = [];
      }
    });
    if (currentLine.length > 0) lines.push(currentLine.join(' '));
    return lines;
  };

  const descLines = splitIntoLines(`${project.projectDescription} At Studio Blindfold, we strip away the unnecessary to uncover the raw identity waiting underneath.`);

  return (
    <section className="section section-project-details">
      <button
        type="button"
        className="project-back-btn"
        onClick={goBackToProjects}
      >
        <span>←</span> Back to Projects
      </button>

      <div className="project-layout-full">
        {project.service === 'Video Animation' ? (
          <div
            className="project-image-container-video"
            ref={imageWrapRef}
            style={{ backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <video 
              key={project.projectImage.V1}
              src={project.projectImage.V1} 
              autoPlay={true} 
              muted={true}
              controls 
              playsInline
              loop
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
        ) : (
          <div
            className="project-image-container"
            ref={imageWrapRef}
            style={{ cursor: 'none' }}
          >
            <svg className="fluid-mask-svg" aria-hidden="true">
              <defs>
                <filter
                  id="blob-edge"
                  x="-60%" y="-60%"
                  width="220%" height="220%"
                  colorInterpolationFilters="sRGB"
                >
                  <feTurbulence
                    ref={turbulenceRef}
                    type="fractalNoise"
                    baseFrequency="0.007 0.009"
                    numOctaves="1"
                    seed="8"
                    stitchTiles="noStitch"
                    result="noise"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale="55"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
                <mask id="fluid-mask" maskUnits="userSpaceOnUse">
                  <circle
                    ref={maskCircleRef}
                    cx="0" cy="0" r="0"
                    fill="white"
                    filter="url(#blob-edge)"
                  />
                </mask>
              </defs>
            </svg>

            <img src={baseImgSrc} alt={`${project.projectName}`} className="project-img project-img-base" draggable={false} loading="eager" />

            <div ref={revealLayerRef} className="project-reveal-layer">
              <img src={revealImgSrc} alt={`${project.projectName}`} className="project-img project-img-reveal" draggable={false} loading="eager" />
            </div>

            {images.length > 1 && (
              <>
                <div className={`reveal-label-before ${isHovering ? 'label-hidden' : ''}`}>{baseLabel}</div>
                <div className={`reveal-label-after ${isHovering ? 'label-show' : ''}`}>{revealLabel}</div>
                <div className={`toggle-hint ${isAnimating ? 'hint-faded' : ''}`}>
                  <span className="toggle-hint-icon">✦</span> Click to reveal {revealLabel}
                </div>
                <div
                  ref={cursorBubbleRef}
                  className={`reveal-cursor-bubble ${isHovering && !isAnimating ? 'is-visible' : ''}`}
                >
                  <div ref={textRingRef} className="reveal-text-ring" />
                  <div className="reveal-center-dot" />
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="project-fixed-notch" ref={notchRef}>
        <div className="notch-left">
          <h2 className="pd-notch-title" ref={titleRef}>{project.projectName}</h2>
          <div className="pd-notch-desc" ref={descRef}>
            {descLines.map((line, i) => (
              <div key={i} className="desc-line-wrapper">
                <span className="desc-line">{line}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="notch-right" ref={notchBtnRef}>
          {project.websiteLink && (
            <a href={project.websiteLink} target="_blank" rel="noopener noreferrer" className="notch-link-btn">
              <svg className="chain-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </svg>
              <span>Visit the website!</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
