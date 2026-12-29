import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CircleCheck, ShieldCheck } from 'lucide-react';
import { useSite } from '../config/SiteContext.jsx';
import { apiRequest } from '../services/api.js';
import { mediaUrl } from '../config/api.js';
import { Button, Icon, photo } from './AboutUs.jsx';
import './services.css';

function Hero({ data: { settings: s } }) {
  return (
    <section className="au-hero sv-hero" style={photo(s.image)}>
      <p className="au-label">{s.label}</p>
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
          {card.image && <img src={mediaUrl(card.image)} alt={card.title} loading="lazy" />}
          <div>
            <strong>{String(i + 1).padStart(2, '0')}</strong>
            <h3>{card.title}</h3>
            <ul>
              {card.summary.split('\n').filter((point) => point.trim()).map((point) => (
                <li key={point}><CircleCheck size={18} aria-hidden="true" /> {point}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}

function Capabilities({ data: { settings, cards } }) {
  return (
    <section className="sv-capabilities" style={photo(settings.image)}>
      <Heading settings={settings} />
      {cards.length > 0 && (
        <ul>
          {cards.map((card) => (
            <li key={card.id}>
              {card.image && <img src={mediaUrl(card.image)} alt="" loading="lazy" />}
              <div>
                <Icon name={card.icon} size={28} />
                <h3>{card.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      )}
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

const SECTIONS = [['hero', Hero], ['core', Core], ['capabilities', Capabilities], ['promise', Promise_], ['connect', Connect]];

export default function Services() {
  const { name } = useSite();
  const { hash } = useLocation();
  const [sections, setSections] = useState({});
  useEffect(() => {
    document.title = `Services | ${name}`;
  }, [name]);
  useEffect(() => {
    apiRequest('public/page.php?page=services').then((result) => setSections(result.sections)).catch(() => setSections({}));
  }, []);
  // Links such as /services#annual-maintenance arrive before the content does
  useEffect(() => {
    if (hash && sections.core) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, sections]);

  return <div className="about-page services-page">{SECTIONS.map(([key, Section]) => sections[key] && <Section key={key} data={sections[key]} />)}</div>;
}
