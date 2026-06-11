import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import useSEOMeta from '../hooks/useSEOMeta';
import FooterSection from './FooterSection';

const ThankYouPage = ({ setLoaded }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Guard: if user lands here without going through the form, redirect them
  const fromForm = location.state?.fromForm === true;

  useSEOMeta({
    title: 'Thank You | Studio Blindfold',
    description: 'Thank you for reaching out to Studio Blindfold. We have received your message and will get back to you shortly.',
    canonical: 'https://studioblindfold.com/thank-you',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (setLoaded) setLoaded(true);

    // If someone navigates here directly without submitting the form, bounce them
    if (!fromForm) {
      navigate('/', { replace: true });
    }
  }, [fromForm, navigate, setLoaded]);

  if (!fromForm) return null;

  return (
    <>
      <section className="thankyou-section section">
        {/* Ambient glow blobs */}
        <div className="ty-blob ty-blob--left" aria-hidden="true" />
        <div className="ty-blob ty-blob--right" aria-hidden="true" />

        <div className="ty-inner">
          {/* Animated checkmark */}
          <div className="ty-check-wrap">
            <svg
              className="ty-check"
              viewBox="0 0 52 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle className="ty-check__circle" cx="26" cy="26" r="25" stroke="currentColor" strokeWidth="1.5" />
              <path className="ty-check__tick" d="M14 26l8 8 16-16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Badge */}
          <p className="ty-badge">MESSAGE RECEIVED</p>

          {/* Headline */}
          <h1 className="ty-heading">
            we got your{' '}
            <span className="italic-serif ty-heading--accent">message</span>{' '}
            <span className="accent-color-text">&rarr;</span>
          </h1>

          {/* Body */}
          <p className="ty-body">
            Thanks for reaching out! We review every inquiry personally and
            typically respond within <strong>24&ndash;48 hours</strong>. We'll
            hit your inbox soon to say hi and discuss your project.
          </p>

          {/* Info chips */}
          <ul className="ty-chips" aria-label="What happens next">
            <li className="ty-chip">
              <span className="ty-chip__num">01</span>
              <span>We review your inquiry</span>
            </li>
            <li className="ty-chip">
              <span className="ty-chip__num">02</span>
              <span>We reach out to say hi</span>
            </li>
            <li className="ty-chip">
              <span className="ty-chip__num">03</span>
              <span>We discuss your project</span>
            </li>
          </ul>

          {/* CTA buttons */}
          <div className="ty-actions">
            <Link to="/" className="ty-btn ty-btn--primary">
              Back to Home
            </Link>
            <Link to="/work/logos-brandings" className="ty-btn ty-btn--ghost">
              See Our Work
            </Link>
          </div>
        </div>
      </section>

      <FooterSection />
    </>
  );
};

export default ThankYouPage;
