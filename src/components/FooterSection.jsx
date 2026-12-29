'use client';

import React from 'react';
import Link from 'next/link';
import './FooterSection.css';

const WORK = [
  ['/work/logos-brandings', 'Logos & Branding'],
  ['/work/websites', 'Web Design'],
  ['/work/video-animations', 'Video Animations'],
  ['/work/book-covers', 'Book Covers'],
];
const STUDIO = [
  ['/about', 'About'],
  ['/authors', 'For Authors'],
  ['/services', 'Services'],
  ['/contact', 'Contact'],
];

const Links = ({ title, links }) => (
  <nav className="footer-list anim-fade-up" aria-label={`${title} pages`}>
    <h2>{title}</h2>
    {links.map(([to, label]) => <Link key={to} href={to}>{label}</Link>)}
  </nav>
);

const FooterSection = () => (
  <footer className="main-footer">
    <div className="footer-top">
      <div className="footer-lead anim-fade-up">
        <img src="/assets/home/hero-icon.webp" loading="lazy" alt="Studio Blindfold icon — brand identity and creative agency" />
        <p className="footer-lead__title">Unlock Your Potential</p>
        <p>Independent creative &amp; digital studio.</p>
        <Link href="/contact" className="footer-start">Start a project</Link>
      </div>
      <Links title="Work" links={WORK} />
      <Links title="Studio" links={STUDIO} />
      <div className="footer-list footer-list--contact anim-fade-up" itemScope itemType="https://schema.org/Organization">
        <meta itemProp="name" content="Studio Blindfold" />
        <h2>Get in touch</h2>
        <a href="mailto:blindfold.studioz@gmail.com" itemProp="email">blindfold.studioz@gmail.com</a>
        <a href="tel:+923463308679" itemProp="telephone">+92 346 3308679</a>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} Studio Blindfold. All rights reserved.</p>
      <p>Brand Identity Design, Web Development, App Development, Book Cover Design.</p>
    </div>
  </footer>
);

export default FooterSection;
