'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useLayout } from '../context/LayoutContext';
import { bookCoversData } from '../data/bookCoversData';
import './BookCoversPage.css';

const BookCoversPage = (props) => {
  const context = useLayout();
  const setLoaded = props.setLoaded ?? context.setLoaded;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (setLoaded) setLoaded(true);
  }, [setLoaded]);

  return (
    <section className="book-covers-page">
      <div className="book-covers-shell">
        <div className="book-covers-header">
          <span className="book-covers-kicker">Works / Book Covers</span>
          <h1 className="book-covers-title">Book Cover Design</h1>
          <p className="book-covers-intro">
            Professional book cover design for authors, publishers, and storytellers worldwide.
            A curated archive of Studio Blindfold cover design work — each piece built to stop the scroll and sell the story.
          </p>
        </div>

        <div className="book-masonry-grid">
          {bookCoversData.map((project) => (
            <Link
              key={project.id}
              href={`/project/${project.slug}`}
              className="book-masonry-card"
            >
              <div className="book-masonry-image-wrap">
                <img
                  src={project.thumbnail}
                  alt={project.projectName}
                  className="book-masonry-image"
                  loading="lazy"
                />
              </div>
              <div className="book-masonry-meta">
                <h2 className="book-masonry-title">{project.projectName}</h2>
                <p className="book-masonry-desc">{project.projectDescription}</p>
                <span className="book-masonry-cta">Open project</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookCoversPage;
