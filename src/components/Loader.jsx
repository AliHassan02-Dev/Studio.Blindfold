'use client';

import React from 'react';

const Loader = ({ loaded }) => {
  return (
    <div className={`site-loader ${loaded ? 'site-loader--hidden' : ''}`}>
      <div className="loader-inner">
        <div className="loader-ring" />
        <span className="loader-text">studio.blindfold</span>
      </div>
    </div>
  );
};

export default Loader;
