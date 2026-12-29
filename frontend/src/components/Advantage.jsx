import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Handshake, HardHat, Puzzle, Settings, ShieldCheck, Users, Wrench } from 'lucide-react';
import { apiRequest } from '../services/api.js';
import { mediaUrl } from '../config/api.js';
import './advantage.css';

const ICONS = { team: Users, shield: ShieldCheck, handshake: Handshake, puzzle: Puzzle, wrench: Wrench, building: Building2, worker: HardHat, gear: Settings };

export default function Advantage() {
  const [advantage, setAdvantage] = useState(null);
  useEffect(() => {
    apiRequest('public/advantage.php').then((result) => setAdvantage(result.advantage)).catch(() => setAdvantage(null));
  }, []);

  if (!advantage) return null;
  const s = advantage.settings;
  const button = <>{s.button_label} <ArrowRight size={18} aria-hidden="true" /></>;

  return (
    <section className="advantage" style={s.image ? { backgroundImage: `url("${mediaUrl(s.image)}")` } : undefined}>
      <p className="advantage-label">{s.label}</p>
      <h2><span>{s.title}</span><em>{s.highlight}</em></h2>
      {s.description && <p className="advantage-description">{s.description}</p>}
      {advantage.cards.length > 0 && (
        <ul className="advantage-cards">
          {advantage.cards.map((card) => {
            const Icon = ICONS[card.icon] ?? Users;
            return (
              <li key={card.id} className={card.color}>
                <span className="advantage-icon"><Icon size={30} aria-hidden="true" /></span>
                <h3>{card.title}</h3>
                <p>{card.summary}</p>
              </li>
            );
          })}
        </ul>
      )}
      {s.show_button && (s.button_link.startsWith('/')
        ? <Link to={s.button_link} className="advantage-button">{button}</Link>
        : <a href={s.button_link} className="advantage-button">{button}</a>)}
    </section>
  );
}
