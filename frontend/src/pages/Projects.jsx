import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import { Building2, Hammer, Sofa, Users } from 'lucide-react';
import { useSite } from '../config/SiteContext.jsx';
import { apiRequest } from '../services/api.js';
import { mediaUrl } from '../config/api.js';
import { Button, Questions, photo } from './AboutUs.jsx';
import './projects.css';

// All groups are on one long page; each tab jumps to its first group.
const TABS = [
  { field: 'tab1', label: 'Property Maintenance', Icon: Building2, groups: ['residential'] },
  { field: 'tab4', label: 'Facilities Management', Icon: Users, groups: ['facilities'] },
  { field: 'tab2', label: 'Civil Construction', Icon: Hammer, groups: ['civil'] },
  { field: 'tab3', label: 'Interior Fit-Out', Icon: Sofa, groups: ['interior'] },
];

function Hero({ data: { settings: s } }) {
  return (
    <section className="au-hero pj-hero" style={photo(s.image)}>
      <p className="au-label">{s.label}</p>
      {s.alt && <span className="visually-hidden" role="img" aria-label={s.alt} />}
      <h1>{s.title} <em>{s.highlight}</em></h1>
      {s.description && <p className="au-hero-text">{s.description}</p>}
    </section>
  );
}

function Group({ name, data: { settings: s, cards } }) {
  return (
    <section id={`projects-${name}`} className={`pj-group ${name}`}>
      <h2>{s.title}</h2>
      {s.description && <p className="pj-description">{s.description}</p>}
      {cards.length > 0 && (
        <ul>
          {cards.map((card) => (
            <li key={card.id}>
              {card.image && <img src={mediaUrl(card.image)} alt={card.alt || card.title} loading="lazy" />}
              <div>
                <h3>{card.title}</h3>
                {card.intro && <p className="intro">{card.intro}</p>}
                {card.summary.split('\n').filter(Boolean).map((line) => (
                  <p key={line} className={name === 'civil' && !line.startsWith('Client') ? 'scope' : 'detail'}>{line}</p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Connect({ data: { settings: s } }) {
  const question = s.title_end.endsWith('?');
  return (
    <section className="pj-connect">
      <div style={photo(s.image)}>
        <p className="pj-kicker">{s.label}</p>
        <h2>
          <span>{s.title}</span>
          <em>{s.highlight}</em> {question ? s.title_end.slice(0, -1) : s.title_end}{question && <b>?</b>}
        </h2>
        {s.description && <p className="pj-text">{s.description}</p>}
        <div className="au-buttons">
          {s.show_button && <Button label={s.button_label} link={s.button_link} className="primary" />}
          {s.show_button2 && <Button label={s.button2_label} link={s.button2_link} className="outline" />}
        </div>
      </div>
    </section>
  );
}

export default function Projects() {
  const { name } = useSite();
  const [sections, setSections] = useState({});
  const [chosen, setChosen] = useState('tab1');
  usePageMeta('projects', `Projects | ${name}`, name);
  useEffect(() => {
    apiRequest('public/page.php?page=projects').then((result) => setSections(result.sections)).catch(() => setSections({}));
  }, []);

  // Links such as /projects#projects-civil arrive before the content does
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash || !sections.hero) return undefined;
    const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' }), 300);
    return () => clearTimeout(timer);
  }, [hash, sections]);

  // Underline the tab of the part being read
  useEffect(() => {
    const follow = () => {
      const passed = TABS.filter((tab) => tab.groups.some((group) => {
        const top = document.getElementById(`projects-${group}`)?.getBoundingClientRect().top;
        return top !== undefined && top < window.innerHeight * 0.4;
      }));
      setChosen(passed.at(-1)?.field ?? 'tab1');
    };
    window.addEventListener('scroll', follow, { passive: true });
    return () => window.removeEventListener('scroll', follow);
  }, []);

  // The tab bar stays just under the sticky site header, whatever its height
  const [headerHeight, setHeaderHeight] = useState(0);
  useEffect(() => {
    const header = document.querySelector('.site-header');
    if (!header) return undefined;
    const watch = new ResizeObserver(() => setHeaderHeight(header.offsetHeight));
    watch.observe(header);
    return () => watch.disconnect();
  }, []);

  const jump = (tab) => {
    const group = tab.groups.find((key) => sections[key]);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(`projects-${group}`)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  };

  // A tab whose groups are all hidden is left out
  const tabs = TABS.filter((tab) => tab.groups.some((group) => sections[group]));
  const open = tabs.find((tab) => tab.field === chosen) ?? tabs[0];

  return (
    <div className="about-page projects-page" style={{ '--header': `${headerHeight}px` }}>
      {sections.hero && <Hero data={sections.hero} />}
      {/* The pinned tab bar lets go where the projects end */}
      <div className="pj-list">
      {open && (
        <div className={sections.hero ? 'pj-tabs over' : 'pj-tabs'} aria-label="Project categories">
          {tabs.map((tab) => (
            <button type="button" key={tab.field} aria-current={tab.field === open.field || undefined} onClick={() => jump(tab)}>
              <tab.Icon size={22} aria-hidden="true" /> {sections.hero?.settings[tab.field] || tab.label}
            </button>
          ))}
        </div>
      )}
      {TABS.flatMap((tab) => tab.groups).map((group) => sections[group] && <Group key={group} name={group} data={sections[group]} />)}
      </div>
      {sections.faq && <Questions data={sections.faq} />}
      {sections.connect && <Connect data={sections.connect} />}
    </div>
  );
}
