import { useEffect, useState } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CircleCheck, ShieldCheck } from 'lucide-react';
import { useSite } from '../config/SiteContext.jsx';
import { apiRequest } from '../services/api.js';
import { mediaUrl } from '../config/api.js';
import { Button, Icon, photo } from './AboutUs.jsx';
import { FaqList } from '../components/NewSections.jsx';
import '../components/new-sections.css';
import './services.css';

function Hero({ data: { settings: s } }) {
  return (
    <section className="au-hero sv-hero" style={photo(s.image)}>
      <p className="au-label">{s.label}</p>
      {s.alt && <span className="visually-hidden" role="img" aria-label={s.alt} />}
      <h1>
        {s.title.split('\n').map((line) => (
          <span key={line}>{line.startsWith('&') ? <><em>&amp;</em>{line.slice(1)}</> : line}</span>
        ))}
      </h1>
      {s.description && <p className="au-hero-text">{s.description}</p>}
      {s.show_button && <div className="au-buttons"><Button label={s.button_label} link={s.button_link} className="primary" /></div>}
    </section>
  );
}

function Heading({ settings: s }) {
  return (
    <>
      <p className="sv-label">{s.label}</p>
      <h2>{s.title}</h2>
      {s.description && <p className="sv-description">{s.description}</p>}
    </>
  );
}

function Core({ data: { settings, cards } }) {
  return (
    <section className="sv-core">
      <Heading settings={settings} />
      {cards.map((card, i) => (
        <article key={card.id} id={card.anchor}>
          {card.image && <img src={mediaUrl(card.image)} alt={card.alt || card.title} loading="lazy" />}
          <div>
            <strong>{String(i + 1).padStart(2, '0')}</strong>
            <h3>{card.title}</h3>
            {card.intro && <p className="sv-intro">{card.intro}</p>}
            <ul>
              {card.summary.split('\n').filter((point) => point.trim()).map((point) => (
                <li key={point}><CircleCheck size={18} aria-hidden="true" /> {point}</li>
              ))}
            </ul>
            {card.button_label && <div className="au-buttons"><Button label={card.button_label} link={card.button_link} className="primary" /></div>}
          </div>
        </article>
      ))}
    </section>
  );
}

function Capabilities({ data: { settings, cards } }) {
  return (
    <section id="capabilities" className="sv-capabilities" style={photo(settings.image)}>
      <Heading settings={settings} />
      {cards.length > 0 && (
        <ul>
          {cards.map((card) => (
            <li key={card.id} tabIndex={card.summary ? 0 : undefined}>
              {card.image && <img src={mediaUrl(card.image)} alt={card.alt || ''} loading="lazy" />}
              <div>
                <Icon name={card.icon} size={28} />
                <h3>{card.title}</h3>
                {card.summary && <p>{card.summary}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// Heading of the newer sections, with its last words in sky blue
function Kicked({ settings: s }) {
  return (
    <>
      {s.label && <p className="sv-kicker">{s.label}</p>}
      <h2>{s.title} <em>{s.highlight}</em></h2>
      {s.description && <p className="sv-lead">{s.description}</p>}
    </>
  );
}

// Photo cards: the property types and the featured projects
function PhotoCards({ className, data: { settings, cards } }) {
  return (
    <section className={`sv-new ${className}`}>
      <Kicked settings={settings} />
      {cards.length > 0 && (
        <ul>
          {cards.map((card) => (
            <li key={card.id}>
              {card.image && <img src={mediaUrl(card.image)} alt={card.alt || card.title} loading="lazy" />}
              <div>
                <h3>{card.title}</h3>
                <p>{card.summary}</p>
                {card.button_label && <Link to={card.button_link}>{card.button_label} <ArrowRight size={16} aria-hidden="true" /></Link>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
const Properties = ({ data }) => <PhotoCards className="sv-properties" data={data} />;
const Featured = ({ data }) => <PhotoCards className="sv-featured" data={data} />;

export function Steps({ data: { settings, cards } }) {
  return (
    <section className="sv-new sv-steps">
      <Kicked settings={settings} />
      {cards.length > 0 && (
        <ul>
          {cards.map((card, i) => (
            <li key={card.id}>
              <strong>{String(i + 1).padStart(2, '0')}</strong>
              <h3>{card.title}</h3>
              <p>{card.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Questions({ data: { settings, cards } }) {
  return (
    <section className="sv-new sv-faq faq" style={photo(settings.image)}>
      <Kicked settings={settings} />
      <FaqList items={cards} />
    </section>
  );
}

function Promise_({ data: { settings: s } }) {
  return (
    <section className="sv-promise">
      <div style={photo(s.image)}>
        <span><ShieldCheck size={38} aria-hidden="true" /></span>
        <h2>{s.title}</h2>
        <p>{s.description}</p>
      </div>
    </section>
  );
}

function Connect({ data: { settings: s } }) {
  return (
    <section className="sv-connect">
      <div style={photo(s.image)}>
        <h2>{s.title}</h2>
        {s.description && <p>{s.description}</p>}
        <div className="au-buttons">
          {s.show_button && <Button label={s.button_label} link={s.button_link} className="primary" />}
          {s.show_button2 && <Button label={s.button2_label} link={s.button2_link} className="outline" />}
        </div>
      </div>
    </section>
  );
}

const SECTIONS = [['hero', Hero], ['core', Core], ['capabilities', Capabilities], ['properties', Properties], ['process', Steps], ['featured', Featured], ['promise', Promise_], ['faq', Questions], ['connect', Connect]];

export default function Services() {
  const { name } = useSite();
  const { hash } = useLocation();
  const [sections, setSections] = useState({});
  usePageMeta('services', `Services | ${name}`, name);
  useEffect(() => {
    apiRequest('public/page.php?page=services').then((result) => setSections(result.sections)).catch(() => setSections({}));
  }, []);
  // Links such as /services#annual-maintenance arrive before the content does
  useEffect(() => {
    if (hash && sections.core) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, sections]);

  return <div className="about-page services-page">{SECTIONS.map(([key, Section]) => sections[key] && <Section key={key} data={sections[key]} />)}</div>;
}
