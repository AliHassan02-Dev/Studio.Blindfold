'use client';

import React, { useState, useEffect, useRef } from 'react';

const VideoThumbnail = ({ src, className, alt }) => {
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '200px' } // Load slightly before it enters viewport
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={videoRef}
      style={{ 
        position: 'relative', 
        width: '100%', 
        paddingTop: '56.25%', // 16:9 aspect ratio
        background: '#0a0a0a',
        overflow: 'hidden'
      }}
    >
      {isVisible && (
        <video
          src={`${src}#t=2.0`} // Seek to 2 seconds to avoid black start
          className={className}
          autoPlay={false}
          muted={true}
          playsInline
          preload="metadata"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            opacity: 0,
            transition: 'opacity 0.6s ease'
          }}
          onLoadedData={(e) => {
            e.target.style.opacity = 1;
          }}
        />
      )}
    </div>
  );
};

export default VideoThumbnail;
