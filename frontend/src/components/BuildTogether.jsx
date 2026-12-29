import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Handshake, HardHat, ShieldCheck, Users, Wrench } from 'lucide-react';
import { mediaUrl } from '../config/api.js';
import useCardSection from './useCardSection.js';
import './build-together.css';

const ICONS = { handshake: Handshake, building: Building2, team: Users, shield: ShieldCheck, worker: HardHat, wrench: Wrench };

function Button({ label, link, className }) {
  const content = <>{label} <ArrowRight size={18} aria-hidden="true" /></>;
  return link.startsWith('/')
    ? <Link to={link} className={className}>{content}</Link>
    : <a href={link} className={className}>{content}</a>;
}

export default function BuildTogether() {
  const section = useCardSection('cta');
  if (!section) return null;
  const s = section.settings;
  // As designed, the last word of the heading starts the second line.
  const words = s.title.trim().split(' ');
  const lastWord = /[.?!]$/.test(s.title.trim()) ? '' : words.pop();

  return (
    <section className="together">
      <div className="together-banner" style={s.image ? { '--photo': `url("${mediaUrl(s.image)}")` } : undefined}>
        {s.alt && <span className="visually-hidden" role="img" aria-label={s.alt} />}
        <p className="together-label">{s.label}</p>
        <h2>{words.join(' ')} <span>{lastWord} <em>{s.highlight}</em></span></h2>
        {s.description && <p className="together-description">{s.description}</p>}
        <div className="together-buttons">
          {s.show_button && <Button label={s.button_label} link={s.button_link} className="primary" />}
          {s.show_button2 && <Button label={s.button2_label} link={s.button2_link} className="outline" />}
        </div>
      </div>
      {section.cards.length > 0 && (
        <ul className="together-stats">
          {section.cards.map((stat) => {
            const Icon = ICONS[stat.icon] ?? Handshake;
            return (
              <li key={stat.id}>
                <Icon className={stat.color} size={42} aria-hidden="true" />
                <div>
                  <strong>{stat.value}</strong>
                  <span>{stat.title}</span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
