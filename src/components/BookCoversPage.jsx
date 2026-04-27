import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookCoversData } from '../data/bookCoversData';
import './BookCoversPage.css';

const BookCoversPage = ({ setLoaded }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    if (setLoaded) setLoaded(true);
  }, [setLoaded]);

  return (
    <section className="book-covers-page">
      <div className="book-covers-shell">
        <div className="book-covers-header">
          <span className="book-covers-kicker">Works / Book Covers</span>
          <h1 className="book-covers-title">Book Covers</h1>
          <p className="book-covers-intro">
            A curated wall of cover design work pulled from the Studio Blindfold archive.
            Each piece opens into its full presentation set.
          </p>
        </div>

        <div className="book-masonry-grid">
          {bookCoversData.map((project) => (
            <Link
              key={project.id}
              to={`/project/${project.slug}`}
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
