'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AUTHOR_COVERS, HERO_COVERS } from '../data/authorsData';
import BookCover, { coverUrl } from './BookCover';

const preload = (slug) => {
  new Image().src = coverUrl(slug);
};

// Covers at search-result size. Choosing one shows the same cover large.
const CoverPicker = () => {
  const [active, setActive] = useState(HERO_COVERS[0]);
  const [picked, setPicked] = useState(false);
  const { title, author } = AUTHOR_COVERS[active];

  return (
    <>
      <div className="authors-thumbs" role="group" aria-label="Choose a cover to see it larger">
        {HERO_COVERS.map((slug) => (
          <button
            key={slug}
            type="button"
            className="authors-thumb"
            aria-pressed={slug === active}
            aria-label={AUTHOR_COVERS[slug].title}
            onPointerEnter={() => preload(slug)}
            onFocus={() => preload(slug)}
            onClick={() => {
              setActive(slug);
              setPicked(true);
            }}
          >
            <BookCover slug={slug} sizes="60px" alt="" />
          </button>
        ))}
      </div>

      <figure className="authors-feature">
        <BookCover
          key={active}
          slug={active}
          sizes="(max-width: 900px) 50vw, 380px"
          className={`authors-feature__cover${picked ? ' authors-feature__cover--picked' : ''}`}
          fetchPriority="high"
        />
        <figcaption className="authors-feature__caption" aria-live="polite">
          <span className="authors-feature__title">{title}</span>
          {author && <span className="authors-feature__author">by {author}</span>}
          <Link href={`/project/${active}`} className="authors-link">See the project</Link>
        </figcaption>
      </figure>
    </>
  );
};

export default CoverPicker;
