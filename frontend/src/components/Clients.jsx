import { mediaUrl } from '../config/api.js';
import useCardSection from './useCardSection.js';
import './clients.css';

export default function Clients() {
  const section = useCardSection('clients');
  if (!section) return null;
  const s = section.settings;
  const logos = section.cards.filter((card) => card.image);
  const moving = logos.length > 4;

  // The row is drawn twice so it can loop without a gap; screen readers hear it once.
  const row = (copy) => (
    <ul aria-hidden={copy || undefined} className={copy ? 'copy' : undefined}>
      {logos.map((card) => (
        <li key={card.id}><img src={mediaUrl(card.image)} alt={copy ? '' : `${card.title} logo`} /></li>
      ))}
    </ul>
  );

  return (
    <section className="clients">
      <h2>{s.title} <em>{s.highlight}</em></h2>
      {s.description && <p>{s.description}</p>}
      {logos.length > 0 && (
        <div className={moving ? 'clients-row moving' : 'clients-row'} tabIndex={0} aria-label="Our clients">
          <div className="clients-track" style={{ '--time': `${logos.length * 4}s` }}>
            {row(false)}
            {moving && row(true)}
          </div>
        </div>
      )}
    </section>
  );
}
