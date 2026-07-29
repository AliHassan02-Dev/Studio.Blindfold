'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

const PageTransition = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (prefersReducedMotion || !isMounted) {
    return <main className="page-transition-surface">{children}</main>;
  }

  return (
    <motion.main
      className="page-transition-surface"
      initial={{ opacity: 0, y: 22, scale: 0.985, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -16, scale: 1.012, filter: 'blur(8px)' }}
      transition={{ duration: 0.48, ease }}
    >
      <motion.div
        className="page-transition-wash"
        aria-hidden="true"
        initial={{ opacity: 0.42, x: '-8%' }}
        animate={{ opacity: 0, x: '8%' }}
        exit={{ opacity: 0.34, x: '0%' }}
        transition={{ duration: 0.5, ease }}
      />

      <motion.div
        className="page-transition-content"
      >
        {children}
      </motion.div>
    </motion.main>
  );
};

export default PageTransition;
