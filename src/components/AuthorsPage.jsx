import React from 'react';
import Link from 'next/link';
import { bookCoversData } from '../data/bookCoversData';
import { videoAnimationsData } from '../data/videoAnimationsData';
import { AUTHOR_COVERS, COVER_GROUPS, JACKET, JACKET_WIDTHS, QUESTIONS, STEPS, TRAILERS } from '../data/authorsData';
import { contactHref } from '../utils/contact';
import { videoPoster } from '../utils/media';
import BookCover from './BookCover';
import ContactCta from './ContactCta';
import { GuideLinks } from './GuidePages';
import CoverPicker from './CoverPicker';
import FooterSection from './FooterSection';
import './AuthorsPage.css';

const jacketUrl = (width) => `/assets/authors/jacket-${width}.webp`;

const trailerStill = ({ slug, frame }, width) =>
  videoPoster({ ...videoAnimationsData.find((video) => video.slug === slug), posterFrame: frame }, width);

const AuthorsPage = () => (
  <>
    <div className="authors-page">
      <section className="authors-hero">
        <h1 className="authors-hero__title">Your book cover has to work this small.</h1>
        <CoverPicker />
        <div className="authors-hero__intro">
          <p>
            In an online shop, your book is a thumbnail next to everyone else’s. We design covers and make trailers for
            authors and publishers.
          </p>
          <div className="authors-hero__actions">
            <Link href={contactHref('book-cover')} className="ty-btn ty-btn--primary" data-cta="authors-top">
              Get a quote
            </Link>
            <a href="#trailers" className="ty-btn ty-btn--ghost">See the trailers</a>
          </div>
        </div>
      </section>

      <section className="authors-section authors-jacket">
        <div className="authors-section__head">
          <h2>Front, spine and back, designed together</h2>
          <p>
            The front gets noticed, the spine gets found on a shelf, and the back sells the story. We design all three
            as one piece of artwork.
          </p>
        </div>
        <figure>
          <img
            src={jacketUrl(JACKET_WIDTHS[1])}
            srcSet={JACKET_WIDTHS.map((width) => `${jacketUrl(width)} ${width}w`).join(', ')}
            sizes="(max-width: 1200px) 92vw, 1120px"
            width={1600}
            height={1156}
            alt={`The open jacket of ${AUTHOR_COVERS[JACKET.slug].title}: back cover, spine and front cover`}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="authors-jacket__parts">
            <span>Back</span>
            <span>Spine</span>
            <span>Front</span>
          </figcaption>
        </figure>
      </section>

      <section className="authors-section">
        <div className="authors-section__head">
          <h2>Find your kind of book</h2>
        </div>
        {COVER_GROUPS.map(({ name, covers }) => (
          <div className="authors-group" key={name}>
            <h3>{name}</h3>
            <ul>
              {covers.map((slug) => (
                <li key={slug}>
                  <Link href={`/project/${slug}`} className="authors-book">
                    <BookCover slug={slug} sizes="(max-width: 700px) 44vw, 210px" alt="" loading="lazy" />
                    <span>{AUTHOR_COVERS[slug].title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Link href="/work/book-covers" className="authors-link authors-group__all">See all {bookCoversData.length} covers</Link>
      </section>

      <section className="authors-section" id="trailers">
        <div className="authors-section__head">
          <h2>Book trailers, 20&nbsp;to&nbsp;70&nbsp;seconds long</h2>
          <p>A short film of your story for your launch, your website and your social pages.</p>
        </div>
        <ul className="authors-trailers">
          {TRAILERS.map((trailer, i) => (
            <li key={trailer.slug}>
              <Link href={`/project/${trailer.slug}`} className="authors-trailer">
                <span className="authors-trailer__still">
                  <img
                    src={trailerStill(trailer, 640)}
                    srcSet={`${trailerStill(trailer, 640)} 640w, ${trailerStill(trailer, 1280)} 1280w`}
                    sizes={i === 0 ? '(max-width: 1200px) 92vw, 1120px' : '(max-width: 700px) 92vw, 550px'}
                    width={1280}
                    height={720}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                </span>
                <span className="authors-trailer__title">
                  Watch {trailer.title} <span>{trailer.seconds} seconds</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={contactHref('video')} className="ty-btn ty-btn--ghost authors-trailers__cta" data-cta="authors-trailers">
          Get a trailer quote
        </Link>
      </section>

      <section className="authors-section">
        <div className="authors-section__head">
          <h2>How it works</h2>
        </div>
        <ol className="authors-steps">
          {STEPS.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="authors-section authors-questions">
        <div className="authors-section__head">
          <h2>Good to know before you start</h2>
        </div>
        <dl>
          {QUESTIONS.map(({ question, answer }) => (
            <div key={question}>
              <dt>{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
      <GuideLinks related="/authors" />
    </div>
    <ContactCta
      title="Got a book on the way?"
      service="book-cover"
    />
    <FooterSection />
  </>
);

export default AuthorsPage;
