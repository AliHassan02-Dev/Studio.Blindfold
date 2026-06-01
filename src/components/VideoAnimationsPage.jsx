import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { videoAnimationsData } from '../data/videoAnimationsData';
import VideoThumbnail from './VideoThumbnail';
import gsap from 'gsap';
import useSEOMeta from '../hooks/useSEOMeta';

const VideoAnimationsPage = ({ setLoaded }) => {
  useSEOMeta({
    title: 'Video Animation & Motion Graphics Portfolio | Studio Blindfold',
    description: 'Browse Studio Blindfold\'s high-impact 2D & 3D video animations and motion graphics. Custom video assets built to elevate SaaS, Web3, and startup brands worldwide.',
    canonical: 'https://studio-blindfold.com/work/video-animations',
  });
  useEffect(() => {
    window.scrollTo(0, 0);
    if (setLoaded) setLoaded(true);

    // Fade up animation for masonry items
    const timer = setTimeout(() => {
      gsap.fromTo('.video-masonry-item', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: 'power3.out' }
      );
    }, 100);

    return () => clearTimeout(timer);
  }, [setLoaded]);

  return (
    <div style={{ 
      paddingTop: '120px', 
      minHeight: '100vh', 
      backgroundColor: 'var(--bg-color)',
    }}>
      {/* Title */}
      <h1 className="anim-fade-up" style={{ 
        fontFamily: "'TT Firs Neue Trial', sans-serif", 
        fontSize: '3rem', 
        color: '#fff', 
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        textAlign: 'center',
        marginBottom: '60px'
      }}>
        Video Animations
      </h1>

      {/* Masonry Grid */}
      <div className="video-masonry-grid">
        {videoAnimationsData.map((project, idx) => (
          <Link 
            to={`/project/${project.slug}`} 
            key={project.id} 
            className="video-masonry-item"
          >
            <VideoThumbnail 
              src={project.projectImage.V1} 
              className="video-thumbnail-img" 
              alt={project.projectName} 
            />
            
            <div className="video-hover-overlay">
              <div className="pulse-play-btn">
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default VideoAnimationsPage;
