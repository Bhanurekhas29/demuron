import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Handshake, HardHat, Settings, ShieldCheck, Users, Wrench } from 'lucide-react';
import { apiRequest } from '../services/api.js';
import { mediaUrl } from '../config/api.js';
import useReveal from './useReveal.js';
import './who-we-are.css';

const ICONS = { team: Users, shield: ShieldCheck, worker: HardHat, handshake: Handshake, gear: Settings, wrench: Wrench, building: Building2 };

export default function WhoWeAre() {
  const [about, setAbout] = useState(null);
  useEffect(() => {
    apiRequest('public/about.php').then((result) => setAbout(result.about)).catch(() => setAbout(null));
  }, []);
  const text = useReveal(about);
  const media = useReveal(about);

  if (!about) return null;
  const s = about.settings;
  const button = <>{s.button_label} <ArrowRight size={18} aria-hidden="true" /></>;

  return (
    <section className="who">
      <div className="who-text reveal" ref={text}>
        <p className="who-label">{s.label}</p>
        <h2><span>{s.title}</span><em>{s.highlight}</em></h2>
        {s.description && <p className="who-description">{s.description}</p>}
        {about.points.length > 0 && (
          <ul className="who-points">
            {about.points.map((point, index) => {
              const Icon = ICONS[point.icon] ?? Users;
              return (
                <li key={point.id} style={{ '--delay': `${0.6 + index * 0.2}s` }}>
                  <div><Icon size={30} strokeWidth={2.25} aria-hidden="true" /> <span>{point.label}</span>{point.summary && <small>{point.summary}</small>}</div>
                </li>
              );
            })}
          </ul>
        )}
        {s.show_button && (s.button_link.startsWith('/')
          ? <Link to={s.button_link} className="who-button">{button}</Link>
          : <a href={s.button_link} className="who-button">{button}</a>)}
      </div>

      {/* Drawn on the design's own coordinates, so the shapes keep their proportions */}
      <div className="who-media reveal" ref={media}>
        <svg viewBox="958 25 842 730" role="img" aria-label={s.alt || undefined} aria-hidden={s.alt ? undefined : true}>
          <clipPath id="who-photo">
            <path d="M1215 127H1400L1535 25H1800V687H1065Q1035 687 1015 674L976 649Q958 636 958 615V565Q958 545 968 525L1150 168Q1172 127 1215 127Z" />
          </clipPath>
          <g className="who-photo">
            {s.image && <image href={mediaUrl(s.image)} x="958" y="25" width="842" height="662" preserveAspectRatio="xMidYMid slice" clipPath="url(#who-photo)" />}
            <path className="light faded" d="M1800 468V687H1722Z" />
          </g>
          <path className="who-accent light" d="M1408 651H1560V722H1372Q1358 722 1364 710L1390 661Q1396 651 1408 651Z" />
          <g className="who-stripe">
            <path className="light" d="M1195 25H1400L1310 127H1228Q1192 127 1172 158L1086 298Q1079 309 1066 309H1052Q1033 309 1043 290Z" />
            <path className="dark" d="M1400 25H1537Q1482 108 1412 127H1310Z" />
          </g>
        </svg>
        {s.show_badge && s.badge_text && (
          <p className="who-badge">
            {s.badge_text.split('\n').map((line, i, all) => <span key={i} className={i > 0 && i === all.length - 1 ? 'last' : undefined}>{line}</span>)}
          </p>
        )}
      </div>
    </section>
  );
}
