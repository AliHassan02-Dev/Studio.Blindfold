'use client';

import React, { useEffect, useRef, useState } from 'react';

// Section heading with the brand's violet brush stroke painted behind its last word
const PaintTitle = ({ first, last, className = '', as: Tag = 'h2' }) => {
  const ref = useRef(null);
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setPainted(true);
      watcher.disconnect();
    }, { rootMargin: '0px 0px -18% 0px' });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`paint-title ${painted ? 'is-painted' : ''} ${className}`}>
      {first}{' '}
      <span className="paint-title__word">
        {last}
        <img src="/assets/real/paint-stroke.webp" alt="" />
      </span>
    </Tag>
  );
};

export default PaintTitle;
