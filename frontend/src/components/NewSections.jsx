import { Link } from 'react-router-dom';
import { Armchair, ArrowRight, Briefcase, Building, Building2, Castle, Factory, House, Package, Plus, Ruler, Warehouse, Zap } from 'lucide-react';
import useCardSection from './useCardSection.js';
import useReveal from './useReveal.js';
import { mediaUrl } from '../config/api.js';
import './new-sections.css';

export const ICONS = { home: House, palace: Castle, tower: Building, building: Building2, office: Briefcase, factory: Factory, package: Package, warehouse: Warehouse, ruler: Ruler, bolt: Zap, sofa: Armchair };

// Heading, text and cards that appear once the section scrolls into view
function Section({ name, className, id, children }) {
  const section = useCardSection(name);
  const ref = useReveal(section, 0.1);
  if (!section) return null;
  const s = section.settings;
  return (
    <section className={`${className} fresh reveal`} id={id} ref={ref}
      style={s.image ? { '--photo': `url("${mediaUrl(s.image)}")` } : undefined}>
      <h2>{s.title} <em>{s.highlight}</em></h2>
      {s.description && <p className="fresh-description">{s.description}</p>}
      {children(section.cards)}
      {s.show_button && (s.button_link.startsWith('/')
        ? <Link to={s.button_link} className="fresh-button">{s.button_label} <ArrowRight size={18} aria-hidden="true" /></Link>
        : <a href={s.button_link} className="fresh-button">{s.button_label} <ArrowRight size={18} aria-hidden="true" /></a>)}
    </section>
  );
}

function Cards({ cards }) {
  return (
    <ul>
      {cards.map((card, index) => {
        const Icon = ICONS[card.icon] ?? Building2;
        return (
          <li key={card.id} style={{ '--delay': `${index * 0.12}s` }}>
            <div>
              <Icon size={32} aria-hidden="true" />
              <h3>{card.title}</h3>
              <p>{card.summary}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export const PropertyTypes = () => <Section name="property" className="property">{(cards) => <Cards cards={cards} />}</Section>;

export const Capabilities = () => <Section name="capability" className="specialist">{(cards) => <Cards cards={cards} />}</Section>;

// Answers stay in the page even while closed
export function FaqList({ items }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details key={item.id}>
          <summary><h3>{item.title}</h3> <Plus size={22} aria-hidden="true" /></summary>
          <p>{item.summary}</p>
        </details>
      ))}
    </div>
  );
}

export const Faq = () => (
  <Section name="faq" className="faq">
    {(cards) => <FaqList items={cards} />}
  </Section>
);
