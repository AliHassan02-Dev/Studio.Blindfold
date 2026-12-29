import React from 'react';
import { AUTHOR_COVERS, COVER_WIDTHS } from '../data/authorsData';

const url = (slug, width) => `/assets/authors/${slug}-${width}.webp`;

export const coverUrl = (slug) => url(slug, COVER_WIDTHS.at(-1));

// A flat front cover (made by `npm run author-covers`). Pass alt="" where the title is written next to it.
const BookCover = ({ slug, sizes, alt, ...rest }) => (
  <img
    src={url(slug, COVER_WIDTHS[1])}
    srcSet={COVER_WIDTHS.map((width) => `${url(slug, width)} ${width}w`).join(', ')}
    sizes={sizes}
    width={400}
    height={600}
    alt={alt ?? `${AUTHOR_COVERS[slug].title} book cover`}
    decoding="async"
    {...rest}
  />
);

export default BookCover;
