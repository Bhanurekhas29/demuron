import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Target } from 'lucide-react';
import { useSite } from '../config/SiteContext.jsx';
import { apiRequest } from '../services/api.js';
import { mediaUrl } from '../config/api.js';
import { ICONS } from '../components/sectionIcons.js';
import './about-us.css';

export const photo = (path) => (path ? { '--photo': `url("${mediaUrl(path)}")` } : undefined);
const number = (index) => String(index + 1).padStart(2, '0');

export function Icon({ name, size }) {
  const [Shape] = ICONS[name] ?? ICONS.building;
  return <Shape size={size} aria-hidden="true" />;
}

export function Button({ label, link, className }) {
  const content = <>{label} <ArrowRight size={18} aria-hidden="true" /></>;
  return link.startsWith('/')
    ? <Link to={link} className={className}>{content}</Link>
    : <a href={link} className={className}>{content}</a>;
}

function Hero({ data: { settings: s } }) {
  return (
    <section className="au-hero" style={photo(s.image)}>
      <p className="au-label">{s.label}</p>
      <h1>{s.title}</h1>
      {s.description && <p className="au-hero-text">{s.description}</p>}
    </section>
  );
}

function Who({ data: { settings: s } }) {
  const images = s.show_images && (s.image || s.image2);
  return (
    <section className={images ? 'au-who' : 'au-who no-images'}>
      <div>
        <p className="au-label">{s.label}</p>
        <h2>{s.title}</h2>
        {s.body.split(/\n\s*\n/).map((text) => <p key={text}>{text}</p>)}
      </div>
      {images && (
        <div className="au-who-images">
          {s.image && <img className="back" src={mediaUrl(s.image)} alt="Building under construction" />}
          {s.image2 && <img className="front" src={mediaUrl(s.image2)} alt="Engineers reviewing a drawing" />}
        </div>
      )}
      {s.show_closing && s.closing && <p className="au-closing">{s.closing}</p>}
    </section>
  );
}

function Purpose({ data: { settings: s } }) {
  const panels = [
    s.show_vision && ['vision', Eye, s.vision_title, s.vision_text],
    s.show_mission && ['mission', Target, s.mission_title, s.mission_text],
  ].filter(Boolean);
  if (!panels.length) return null;
  return (
    <section className={panels.length === 2 ? 'au-purpose split' : 'au-purpose'}>
      {panels.map(([key, Shape, title, text]) => (
        <div key={key} className={key}>
          <span><Shape size={32} aria-hidden="true" /></span>
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

function Values({ data: { settings: s, cards } }) {
  return (
    <section className="au-values">
      <p className="au-label">{s.label}</p>
      <h2>{s.title}</h2>
      {s.description && <p className="au-description">{s.description}</p>}
      {cards.length > 0 && (
        <ul>
          {cards.map((card, i) => (
            <li key={card.id} className={card.color}>
              <span className="au-circle"><Icon name={card.icon} size={32} /></span>
              <div>
                <strong>{number(i)}</strong>
                <h3>{card.title}</h3>
                <p>{card.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Process({ data: { settings: s, cards } }) {
  return (
    <section className="au-process">
      <p className="au-label">{s.label}</p>
      <h2>{s.title}</h2>
      {cards.length > 0 && (
        <ul>
          {cards.map((card, i) => (
            <li key={card.id}>
              <span className="au-circle"><Icon name={card.icon} size={28} /></span>
              <div>
                <strong>{number(i)}</strong>
                <h3>{card.title}</h3>
                <p>{card.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Commitment({ data: { settings: s, cards } }) {
  return (
    <section className="au-commitment" style={photo(s.image)}>
      <p className="au-label">{s.label}</p>
      <h2>{s.title}</h2>
      {cards.length > 0 && (
        <ul>
          {cards.map((card) => (
            <li key={card.id}>
              <Icon name={card.icon} size={42} />
              <h3>{card.title}</h3>
              <p>{card.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Connect({ data: { settings: s } }) {
  return (
    <section className="au-connect">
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

const SECTIONS = [['hero', Hero], ['who', Who], ['purpose', Purpose], ['values', Values], ['process', Process], ['commitment', Commitment], ['connect', Connect]];

export default function AboutUs() {
  const { name } = useSite();
  const [sections, setSections] = useState({});
  useEffect(() => {
    document.title = `About Us | ${name}`;
  }, [name]);
  useEffect(() => {
    apiRequest('public/page.php?page=about-us').then((result) => setSections(result.sections)).catch(() => setSections({}));
  }, []);

  return <div className="about-page">{SECTIONS.map(([key, Section]) => sections[key] && <Section key={key} data={sections[key]} />)}</div>;
}
