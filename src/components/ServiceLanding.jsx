import Link from 'next/link';
import { projectsData } from '../data/projectsData';
import { servicePages, servicePath, studioQuestions } from '../data/servicePages';
import { contactHref } from '../utils/contact';
import { videoPoster } from '../utils/media';
import ContactCta from './ContactCta';
import { GuideLinks } from './GuidePages';
import FooterSection from './FooterSection';
import './AuthorsPage.css';
import './ServiceLanding.css';

const launchOffers = [
  { name:'Author Launch', audience:'For authors preparing to publish or promote a title.', includes:['Book cover design','Author website','Launch visuals'], focus:'Bring the book and author presence together.', service:'book-cover', slug:'author-website-design', work:'/work/book-covers', image:'/assets/small/the-heirs-of-sarah.webp' },
  { name:'Brand Launch', audience:'For a new business or a brand ready for a clearer identity.', includes:['Logo system','Visual identity','Brand guidelines'], focus:'Create a consistent starting point across brand touchpoints.', service:'branding', slug:'branding', work:'/work/logos-brandings', image:'/assets/small/zetara-finance-branding.webp' },
  { name:'Digital Launch', audience:'For businesses that need a connected brand and website.', includes:['Brand identity','Website design','Website development'], focus:'Move from visual direction to a working business website.', service:'website', slug:'web-design', work:'/work/websites', image:'/assets/small/blue-oceans.webp' },
  { name:'E-commerce Launch', audience:'For product businesses building or refreshing an online store.', includes:['Storefront design','Product pages','Cart and checkout scope'], focus:'Plan the brand and shopping experience as one project.', service:'website', slug:'woocommerce-development', work:'/work/websites', image:'/assets/small/loopylamb.webp' },
  { name:'Creative Partnership', audience:'For agencies needing dependable project-based creative support.', includes:['Branding and design','Web and digital','Motion production'], focus:'Agree on workflow, confidentiality and handover around your brief.', service:'multiple', slug:'white-label-design-services', work:'/about', image:'/assets/small/merchandise-me.webp' },
];

const Questions = ({ questions }) => <section className="authors-section authors-questions">
  <div className="authors-section__head"><h2>Good to know before you start</h2></div>
  <dl>{questions.map(([q,a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
</section>;

const ServiceLinks = ({ omit }) => <ul className="service-landing__links">
  {servicePages.filter(s => s.slug !== omit).map(s => <li key={s.slug}><Link className="authors-link" href={servicePath(s.slug)}>{s.name} →</Link><p>{s.description}</p></li>)}
</ul>;

export default function ServiceLanding({ service }) {
  const examples = service?.projects.map(slug => projectsData.find(p => p.slug === slug)).filter(Boolean) || [];
  return <>
    <main className="authors-page service-landing">
      <div className="service-landing__crumb"><Link className="authors-link" href="/">Home</Link> / <Link className="authors-link" href="/services">Services</Link>{service && <> / {service.name}</>}</div>
      <section className="service-landing__hero">
        <h1 className="authors-hero__title">{service?.name || 'Creative & digital services'}</h1>
        <div className="authors-hero__intro">
          <p>{service?.intro || 'Studio Blindfold is an independent creative and digital studio working with businesses, agencies, authors and publishers worldwide across branding, websites, apps, motion and books.'}</p>
          <div className="authors-hero__actions"><Link className="ty-btn ty-btn--primary" href={contactHref(service?.key)} data-cta="service-top">Get a quote</Link><Link className="ty-btn ty-btn--ghost" href={service?.work || '/about'}>See our work</Link></div>
        </div>
      </section>
      {service ? <>
        <section className="authors-section">
          <div className="authors-section__head"><h2>{service.headline}</h2><p>What we can help you with.</p></div>
          <ul className="service-landing__deliverables">{service.deliverables.map(([title,text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
        </section>
        <section className="authors-section">
          <div className="authors-section__head"><h2>Selected work</h2></div>
          <ul className="service-landing__projects">{examples.map(p => <li key={p.slug}>
            <Link href={'/project/'+p.slug}><img src={p.service === 'Video Animation' ? videoPoster(p,640) : '/assets/small/'+p.slug+'.webp'} alt={p.projectName+' — '+p.service} loading="lazy" decoding="async"/><h3>{p.projectName}</h3></Link>
            <p>{p.projectDescription}</p>
          </li>)}</ul>
          <Link className="authors-link" href={service.work}>Explore the portfolio →</Link>
          {service.slug === 'book-design' && <p><Link className="authors-link" href="/authors">See our author-focused page →</Link></p>}
        </section>
        <section className="authors-section">
          <div className="authors-section__head"><h2>How we work</h2></div>
          <ol className="authors-steps">{[['Share the brief','Tell us your goals, references, budget and deadline.'],['Agree on scope','We confirm deliverables, timeline and project price.'],['Create and review','We develop the agreed work and collect your feedback.'],['Deliver','Receive the agreed files or finished build.']].map(([title,text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </section>
        <section className="authors-section"><div className="authors-section__head"><h2>Explore related services</h2></div><ServiceLinks omit={service.slug}/></section>
      </> : <>
        <section className="authors-section"><div className="authors-section__head"><h2>What we do</h2></div><ServiceLinks/></section>
        <section className="authors-section launch-offers" aria-labelledby="launch-offers-title">
          <div className="authors-section__head"><h2 id="launch-offers-title">Start with a clear brief.</h2><p>Defined starting points for common project needs. We confirm the final deliverables, schedule and quote after reviewing your brief.</p></div>
          <div className="launch-offers__grid">{launchOffers.map(offer => <article className="launch-offer" key={offer.name}>
            <Link className="launch-offer__image" href={offer.work}><img src={offer.image} alt={`Portfolio example for ${offer.name}`} loading="lazy" decoding="async"/><span>Explore work ↗</span></Link>
            <div className="launch-offer__copy"><p className="launch-offer__audience">{offer.audience}</p><h3>{offer.name}</h3><p>{offer.focus}</p>
              <ul>{offer.includes.map(item => <li key={item}>{item}</li>)}</ul>
              <Link className="ty-btn ty-btn--primary" href={`/contact?service=${offer.service}&package=${offer.slug}`} data-cta={`package-${offer.slug}`}>Discuss this package</Link>
            </div>
          </article>)}</div>
        </section>
        <section className="authors-section"><div className="authors-section__head"><h2>Meet the team</h2></div><ul className="service-landing__deliverables"><li><h3>Faham Hassan</h3><p>Founder and creative director — creative direction, technology, marketing and publishing.</p></li><li><h3>Full-stack development</h3><p>Website and application implementation.</p></li><li><h3>Video production</h3><p>Motion design, animation and video production.</p></li></ul><Link className="authors-link" href="/about">More about Studio Blindfold →</Link></section>
      </>}
      <Questions questions={service?.questions || studioQuestions}/>
      <GuideLinks related={service ? (service.slug === 'book-design' ? '/authors' : servicePath(service.slug)) : undefined}/>
    </main>
    <ContactCta service={service?.key} title="Let's make something together."/>
    <FooterSection/>
  </>;
}
