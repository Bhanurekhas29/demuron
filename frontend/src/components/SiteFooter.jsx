import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, ChevronRight, Link2, Mail, MapPin, MessageCircle, Phone, Play, Send } from 'lucide-react';
import { useSite } from '../config/SiteContext.jsx';
import { apiRequest } from '../services/api.js';
import './site-footer.css';

function socialIcon(title) {
  const name = title.toLowerCase();
  if (name.includes('linkedin')) return 'in';
  if (name.includes('facebook')) return 'f';
  if (name.includes('twitter')) return 'X';
  if (name.includes('google')) return 'G';
  if (name.includes('instagram')) return <Camera size={18} />;
  if (name.includes('youtube')) return <Play size={18} />;
  if (name.includes('whatsapp')) return <MessageCircle size={18} />;
  if (name.includes('telegram')) return <Send size={18} />;
  return <Link2 size={18} />;
}

export default function SiteFooter() {
  const brand = useSite();
  const [data, setData] = useState(null);
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    apiRequest('public/footer.php').then((result) => setData(result.footer)).catch(() => {});
    apiRequest('public/header.php').then((result) => setMenu(result.header.menu)).catch(() => {});
  }, []);

  if (!data) return null;
  const s = data.settings;
  const address = [s.address_main, s.address_area].filter(Boolean).join(', ');
  const mail = `mailto:${s.email}?subject=${encodeURIComponent(s.email_subject)}&body=${encodeURIComponent(s.email_body)}`;

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {(s.show_about || data.social.length > 0) && <div className="footer-about">
          {s.show_about && <>
          <Link to="/" className="footer-brand">
            <img src={brand.footerLogo} alt={`${brand.name} logo`} width="110" height="110" />
            <span>{brand.displayName}</span>
          </Link>
          <p>{s.description}</p>
          </>}
          {data.social.length > 0 && (
            <ul className="footer-social">
              {data.social.map((item) => (
                <li key={item.id}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.title} title={item.title}>{socialIcon(item.title)}</a>
                </li>
              ))}
            </ul>
          )}
        </div>}

        {s.show_links && <nav className="footer-col" aria-label="Footer">
          <h2>{s.links_heading}</h2>
          <ul>
            {menu.map((item) => (
              <li key={item.page_key}>
                <Link to={item.page_key === 'home' ? '/' : `/${item.page_key}`} className="footer-link">
                  <ChevronRight size={16} aria-hidden="true" /> {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>}

        {data.services.length > 0 && (
          <div className="footer-col">
            <h2>{s.services_heading}</h2>
            <ul>
              {data.services.map((item) => (
                <li key={item.id}>
                  <Link to={item.link || '/services'} className="footer-link"><ChevronRight size={16} aria-hidden="true" /> {item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {s.show_contact && <div className="footer-col">
          <h2>{s.contact_heading}</h2>
          <address>
            {address && (
              <a className="footer-contact" target="_blank" rel="noopener noreferrer"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}>
                <MapPin size={20} aria-hidden="true" />
                <span>
                  <strong>{s.address_main}</strong>
                  <span>{s.address_area}</span>
                  <small>{s.address_details}</small>
                </span>
              </a>
            )}
            {s.phone && (
              <a className="footer-contact" href={`tel:${s.phone.replace(/[^+\d]/g, '')}`}>
                <Phone size={20} aria-hidden="true" />
                <span className="inline">{s.phone} {s.phone_note && <small>({s.phone_note})</small>}</span>
              </a>
            )}
            {s.email && (
              <a className="footer-contact" href={mail}>
                <Mail size={20} aria-hidden="true" />
                <span>{s.email}</span>
              </a>
            )}
          </address>
        </div>}
      </div>

      <p className="footer-copy">© {new Date().getFullYear()} {brand.displayName}. All rights reserved.</p>
      {brand.credit && (
        <p className="footer-credit">
          Designed &amp; Developed by <a href={brand.credit.link} target="_blank" rel="noopener noreferrer">{brand.credit.company}</a>
        </p>
      )}
    </footer>
  );
}
