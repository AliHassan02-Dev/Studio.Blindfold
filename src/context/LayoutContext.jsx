'use client';

import React, { createContext, useContext } from 'react';

const LayoutContext = createContext({
  loaded: false,
  setLoaded: () => {},
  activeGalleryItem: null,
  setActiveGalleryItem: () => {},
  isGalleryHovered: false,
  setIsGalleryHovered: () => {},
});

export const useLayout = () => useContext(LayoutContext);

export const LayoutProvider = ({ children, value }) => {
  return (
    <LayoutContext.Provider value={value}>
      {children}
    </LayoutContext.Provider>
  );
};
