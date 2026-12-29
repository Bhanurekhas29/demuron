import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, HardHat, Settings, Wrench } from 'lucide-react';
import { apiRequest } from '../services/api.js';
import { mediaUrl } from '../config/api.js';
import './hero.css';

const ICONS = { gear: Settings, worker: HardHat, wrench: Wrench, building: Building2 };

function Button({ label, link, className, arrow }) {
  const content = <>{label} {arrow && <ArrowRight size={18} aria-hidden="true" />}</>;
  return link.startsWith('/')
    ? <Link to={link} className={className}>{content}</Link>
    : <a href={link} className={className}>{content}</a>;
}

export default function Hero() {
  const [hero, setHero] = useState(undefined); // undefined: loading, null: hidden

  useEffect(() => {
    apiRequest('public/hero.php').then((result) => setHero(result.hero)).catch(() => setHero(null));
  }, []);

  // The strip items slide in once the strip is on screen
  const strip = useRef(null);
  useEffect(() => {
    if (!strip.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    observer.observe(strip.current);
    return () => observer.disconnect();
  }, [hero]);

  if (hero === undefined) return <div className="hero" aria-busy="true" />;
  if (hero === null) return null;
  const s = hero.settings;

  return (
    <section className="hero">
      {s.image && <img className="hero-image" src={mediaUrl(s.image)} alt={s.alt} fetchPriority="high" />}
      <div className="hero-shade" />
      {s.show_corner && s.corner_text && <div className="hero-shape" aria-hidden="true" />}

      <div className="hero-body">
        <div className="hero-content">
          {s.eyebrow && <p className="hero-eyebrow">{s.eyebrow}</p>}
          <h1>
            <span>{s.title_one} <em>{s.highlight_one}</em></span>
            <span>{s.title_two} <em>{s.highlight_two}</em></span>
          </h1>
          {s.description && <p>{s.description}</p>}
          <div className="hero-buttons">
            {s.show_button_one && <Button label={s.button_one_label} link={s.button_one_link} className="hero-btn solid" arrow />}
            {s.show_button_two && <Button label={s.button_two_label} link={s.button_two_link} className="hero-btn outline" />}
          </div>
        </div>
        {s.show_corner && s.corner_text && <p className="hero-corner">{s.corner_text}</p>}
      </div>

      {hero.strip.length > 0 && (
        <ul className="hero-strip" ref={strip}>
          {hero.strip.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Settings;
            return <li key={item.id} style={{ '--delay': `${index * 0.6}s` }}><Icon size={22} aria-hidden="true" /> {item.label}</li>;
          })}
        </ul>
      )}
    </section>
  );
}
