import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookCoversData } from '../data/bookCoversData';
import './BookCoversPage.css';
import useSEOMeta from '../hooks/useSEOMeta';

const BookCoversPage = ({ setLoaded }) => {
  useSEOMeta({
    title: 'Book Cover Design Portfolio | Studio Blindfold — Professional Book Cover Designer',
    description: 'Browse Studio Blindfold\'s professional book cover design portfolio. Custom book cover design services for authors, publishers, and self-published writers across the US and Canada.',
    canonical: 'https://studio-blindfold.com/work/book-covers',
  });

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
