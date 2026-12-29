import { useEffect, useId, useState } from 'react';
import { BrickWall, Fan, Hammer, HardHat, Settings, Snowflake, Wrench, Zap } from 'lucide-react';
import { apiRequest } from '../services/api.js';
import { mediaUrl } from '../config/api.js';
import './expertise.css';

const ICONS = { snowflake: Snowflake, wrench: Wrench, bolt: Zap, brick: BrickWall, hammer: Hammer, fan: Fan, gear: Settings, worker: HardHat };

// The shapes are drawn on the design's own 402 × 254 card, so they keep their proportions.
function TradeCard({ card, number }) {
  const clip = useId();
  const Icon = ICONS[card.icon] ?? Settings;
  return (
    <li className={`trade ${card.color}`}>
      <svg viewBox="-3 -3 408 260" aria-hidden="true">
        <clipPath id={clip}>
          <path d="M67 7H386Q396 7 394 16L349 239Q347 247 338 247H18Q7 247 9 237L54 16Q56 7 67 7Z" />
        </clipPath>
        <path className="trade-frame" d="M64 2H388Q402 2 399 15L353 240Q350 252 337 252H16Q0 252 3 238L49 14Q52 2 64 2Z" />
        {card.image && <image href={mediaUrl(card.image)} x="100" y="0" width="302" height="254" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`} />}
        <path className="trade-wedge" d="M40 84H108Q121 84 128 95L235 247H18Q7 247 9 237Z" />
        <path className="trade-tab" d="M67 7H150L122 70Q116 82 102 82H52L36 90L54 16Q56 7 67 7Z" />
      </svg>
      <span className="trade-number">{String(number).padStart(2, '0')}</span>
      <span className="trade-icon"><Icon aria-hidden="true" /></span>
      <h3>{card.title}</h3>
    </li>
  );
}

export default function Expertise() {
  const [expertise, setExpertise] = useState(null);
  useEffect(() => {
    apiRequest('public/expertise.php').then((result) => setExpertise(result.expertise)).catch(() => setExpertise(null));
  }, []);

  if (!expertise) return null;
  const s = expertise.settings;

  return (
    <section className={s.image ? 'expertise' : 'expertise no-photo'}>
      <div className="expertise-body">
        <p className="expertise-label">{s.label}</p>
        <h2><span>{s.title}</span><em>{s.highlight}</em></h2>
        {s.description && <p className="expertise-description">{s.description}</p>}
        {expertise.cards.length > 0 && (
          <ul className="trades">
            {expertise.cards.map((card, index) => <TradeCard key={card.id} card={card} number={index + 1} />)}
          </ul>
        )}
      </div>
      {s.image && <img className="expertise-photo" src={mediaUrl(s.image)} alt="" loading="lazy" />}
    </section>
  );
}
