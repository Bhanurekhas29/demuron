import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { mediaUrl } from '../config/api.js';
import useCardSection from './useCardSection.js';
import './selected-work.css';

export default function SelectedWork() {
  const section = useCardSection('work');
  if (!section) return null;
  const s = section.settings;
  const button = <>{s.button_label} <ArrowRight size={18} aria-hidden="true" /></>;

  return (
    <section className="work" style={s.image ? { backgroundImage: `url("${mediaUrl(s.image)}")` } : undefined}>
      <p className="work-label">{s.label}</p>
      <h2>{s.title} <em>{s.highlight}</em></h2>
      {s.description && <p className="work-description">{s.description}</p>}
      {section.cards.length > 0 && (
        <ul className="work-cards">
          {section.cards.map((card) => (
            <li key={card.id}>
              {card.image && <img src={mediaUrl(card.image)} alt={card.alt || card.title} loading="lazy" />}
              <div>
                <h3>{card.title}</h3>
                <p>{card.category}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {s.show_button && (s.button_link.startsWith('/')
        ? <Link to={s.button_link} className="work-button">{button}</Link>
        : <a href={s.button_link} className="work-button">{button}</a>)}
    </section>
  );
}
