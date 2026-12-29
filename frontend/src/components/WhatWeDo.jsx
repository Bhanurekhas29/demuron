import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Armchair, ArrowRight, Building2, Hammer, HardHat, Settings, Wrench } from 'lucide-react';
import { apiRequest } from '../services/api.js';
import { mediaUrl } from '../config/api.js';
import './what-we-do.css';

const ICONS = { worker: HardHat, wrench: Wrench, sofa: Armchair, building: Building2, gear: Settings, hammer: Hammer };

export default function WhatWeDo() {
  const [section, setSection] = useState(null);
  useEffect(() => {
    apiRequest('public/whatwedo.php').then((result) => setSection(result.whatwedo)).catch(() => setSection(null));
  }, []);

  if (!section) return null;
  const s = section.settings;

  return (
    <section className="what">
      <p className="what-label">{s.label}</p>
      <h2>{s.title} <em>{s.highlight}</em></h2>
      {s.description && <p className="what-intro">{s.description}</p>}
      {section.cards.length > 0 && (
        <ul className="what-cards">
          {section.cards.map((card) => {
            const Icon = ICONS[card.icon] ?? HardHat;
            const arrow = <ArrowRight size={20} aria-hidden="true" />;
            const label = `Read more about ${card.title}`;
            return (
              <li key={card.id} className="what-card">
                {card.image && <img src={mediaUrl(card.image)} alt={card.alt || card.title} loading="lazy" />}
                <div className="what-body">
                  <span className="what-icon"><Icon size={38} aria-hidden="true" /></span>
                  <div className="what-text">
                    <h3>{card.title}</h3>
                    <p>{card.summary}</p>
                  </div>
                  {card.link.startsWith('/')
                    ? <Link to={card.link} className="what-arrow" aria-label={label}>{arrow}</Link>
                    : <a href={card.link} className="what-arrow" aria-label={label}>{arrow}</a>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
