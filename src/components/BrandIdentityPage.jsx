import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useSEOMeta from '../hooks/useSEOMeta';
import FooterSection from './FooterSection';

const BrandIdentityPage = ({ setLoaded }) => {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://studioblindfold.com/brand-identity-design#service',
    name: 'Brand Identity Design',
    serviceType: 'Brand Identity Design',
    provider: {
      '@type': 'Organization',
      name: 'Studio Blindfold',
      url: 'https://studioblindfold.com/',
    },
    areaServed: ['United States', 'Canada', 'United Kingdom', 'Australia'],
    description: 'Brand identity design services for startups, SaaS companies, digital products, and modern businesses.',
    offers: {
      '@type': 'Offer',
      url: 'https://studioblindfold.com/brand-identity-design',
      availability: 'https://schema.org/InStock',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://studioblindfold.com/brand-identity-design#faq',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is brand identity design?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Brand identity design is the visual and strategic system that makes a business recognizable. It usually includes logo design, typography, colors, layouts, imagery, voice direction, and usage rules.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is brand identity the same as logo design?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. A logo is one asset inside a brand identity. A full identity defines how the brand looks, sounds, behaves, and stays consistent across websites, presentations, social media, products, and marketing.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you design websites after the brand identity?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Studio Blindfold can extend the identity into a custom website, landing page, app interface, animation, or launch campaign so the brand feels consistent across every touchpoint.',
        },
      },
    ],
  };

  useSEOMeta({
    title: 'Brand Identity Design Agency for Startups | Studio Blindfold',
    description: 'Studio Blindfold creates brand identity design systems for startups, SaaS companies, and digital businesses: strategy, logos, visual identity, guidelines, websites, and launch assets.',
    canonical: 'https://studioblindfold.com/brand-identity-design',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (setLoaded) {
      setLoaded(true);
    }
  }, [setLoaded]);

  return (
    <>
      <main className="seo-page brand-identity-page">
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
        <section className="seo-hero">
          <p className="seo-kicker">Brand Identity Design Agency</p>
          <h1>Brand identity design for startups that need to look unmistakable.</h1>
          <p className="seo-lede">
            Studio Blindfold builds complete brand identity systems for founders, SaaS teams, tech
            companies, and modern businesses that need more than a logo. We shape the strategy,
            visual language, website direction, and launch assets that make a brand easier to trust,
            remember, and choose.
          </p>
          <div className="seo-actions">
            <Link to="/contact" className="seo-primary-link">Start a Brand Project</Link>
            <Link to="/work/logos-brandings" className="seo-secondary-link">View Branding Work</Link>
          </div>
        </section>

        <section className="seo-content-grid" aria-label="Brand identity design services">
          <article>
            <h2>What we build</h2>
            <p>
              A useful brand identity connects strategy with design. Our work can include brand
              positioning, logo design, typography, color systems, iconography, visual direction,
              brand guidelines, social launch assets, presentation design, and website creative
              direction.
            </p>
          </article>
          <article>
            <h2>Who it is for</h2>
            <p>
              We work best with startups, SaaS brands, digital products, Web3 teams, founders,
              authors, agencies, and growing businesses that need a sharper identity before a launch,
              redesign, funding round, or market repositioning.
            </p>
          </article>
          <article>
            <h2>Why it ranks better</h2>
            <p>
              This page gives Google a focused answer for searches around brand identity design,
              branding design, logo and brand systems, startup branding, and visual identity design,
              instead of forcing one homepage to target every service at once.
            </p>
          </article>
        </section>

        <section className="seo-process" aria-label="Brand identity process">
          <p className="seo-kicker">Process</p>
          <h2>A brand system with strategy underneath it.</h2>
          <div className="seo-process-list">
            <div>
              <span>01</span>
              <h3>Brand Positioning</h3>
              <p>Clarify audience, category, voice, values, competitors, and the feeling the brand has to own.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Visual Identity</h3>
              <p>Create logo directions, type, color, composition, image style, and flexible design rules.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Brand Rollout</h3>
              <p>Package the identity into guidelines, web direction, social assets, and launch-ready files.</p>
            </div>
          </div>
        </section>

        <section className="seo-faq" aria-label="Brand identity design FAQs">
          <p className="seo-kicker">FAQ</p>
          <h2>Brand identity design questions</h2>
          <details>
            <summary>What is brand identity design?</summary>
            <p>
              Brand identity design is the visual and strategic system that makes a business
              recognizable. It usually includes logo design, typography, colors, layouts, imagery,
              voice direction, and usage rules.
            </p>
          </details>
          <details>
            <summary>Is brand identity the same as logo design?</summary>
            <p>
              No. A logo is one asset inside a brand identity. A full identity defines how the brand
              looks, sounds, behaves, and stays consistent across websites, presentations, social
              media, products, and marketing.
            </p>
          </details>
          <details>
            <summary>Do you design websites after the brand identity?</summary>
            <p>
              Yes. Studio Blindfold can extend the identity into a custom website, landing page,
              app interface, animation, or launch campaign so the brand feels consistent across
              every touchpoint.
            </p>
          </details>
        </section>
      </main>
      <FooterSection />
    </>
  );
};

export default BrandIdentityPage;
