'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useLayout } from '../context/LayoutContext';
import { bookCoversData } from '../data/bookCoversData';
import pictureShapes from '../data/pictureShapes.json';
import { imageProps } from '../utils/media';
import { startAtTop } from '../utils/scroll';
import ContactCta from './ContactCta';
import FooterSection from './FooterSection';
import PaintTitle from './PaintTitle';
import WorkTile from './WorkTile';
import './WorkPages.css';

const BookCoversPage = (props) => {
  const context = useLayout();
  const setLoaded = props.setLoaded ?? context.setLoaded;

  useEffect(() => {
    startAtTop();
    if (setLoaded) setLoaded(true);
  }, [setLoaded]);

  return (
    <div className="work-page">
      <PaintTitle as="h1" first="book cover" last="design" />
      <div className="work-page__intro">
        <p>
          Professional book cover design for authors, publishers, and storytellers worldwide.
          A curated archive of Studio Blindfold cover design work — each piece built to stop the scroll and sell the story.
        </p>
        <Link href="/authors">Writing a book? See what we do for authors</Link>
      </div>
      <div className="books">
        {bookCoversData.map((project) => (
          <WorkTile key={project.id} project={project} picture={imageProps(project.thumbnail, '(max-width: 699px) 100vw, 33vw')} shape={pictureShapes[project.slug]} caption />
        ))}
      </div>
      <ContactCta title="Need a cover for your book?" service="book-cover" />
      <FooterSection />
    </div>
  );
};

export default BookCoversPage;
