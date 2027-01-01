import Link from 'next/link';
import { guides, guidePath } from '../data/guides';
import { contactHref } from '../utils/contact';
import ContactCta from './ContactCta';
import FooterSection from './FooterSection';
import './AuthorsPage.css';
import './GuidePages.css';

export function GuideLinks({ related, title = 'Useful guides' }) {
  const items = related ? guides.filter(g => g.related === related) : guides;
  if (!items.length) return null;
  return <section className="authors-section guide-links">
    <div className="authors-section__head"><h2>{title}</h2></div>
    <ul>{items.map(g => <li key={g.slug}>
      <p className="guide-kicker">{g.audience}</p>
      <Link href={guidePath(g.slug)}><h3>{g.title}</h3></Link>
      <p>{g.description}</p>
      <Link className="authors-link" href={guidePath(g.slug)}>Read the guide →</Link>
    </li>)}</ul>
  </section>;
}

export default function GuidePages({ guide }) {
  return <>
    <main className="authors-page guides-page">
      <nav className="guide-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/guides">Guides</Link>{guide && ' / ' + guide.audience}</nav>
      {guide ? <article className="guide-article">
        <header><p className="guide-kicker">{guide.audience}</p>
          <h1>{guide.title}</h1>
          <p className="guide-intro">{guide.intro}</p>
          <p className="guide-byline">Studio Blindfold · Creative & digital studio</p>
        </header>
        <div className="guide-body">{guide.sections.map(([title,text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}</div>
        <aside className="guide-next"><h2>See how we can help</h2><Link className="authors-link" href={guide.related}>Explore our service →</Link><Link className="authors-link" href={'/project/'+guide.project}>See a related project →</Link><Link className="ty-btn ty-btn--primary" data-cta="guide-end" href={contactHref(guide.service)}>Request a quote</Link></aside>
      </article> : <>
        <h1 className="guide-index-title">Make better creative decisions.</h1>
        <p className="guide-intro">Practical guides for authors, businesses and creative agencies preparing their next project.</p>
        <GuideLinks title="Explore our guides"/>
      </>}
    </main>
    <ContactCta service={guide?.service} title="Have a project in mind?"/>
    <FooterSection/>
  </>;
}
