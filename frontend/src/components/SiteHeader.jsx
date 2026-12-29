import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useSite } from '../config/SiteContext.jsx';
import { apiRequest } from '../services/api.js';
import './site-header.css';

const pathFor = (key) => (key === 'home' ? '/' : `/${key}`);

function Cta({ cta, onClick }) {
  if (!cta) return null;
  const content = <>{cta.label} <ArrowRight size={18} aria-hidden="true" /></>;
  return cta.link.startsWith('/')
    ? <Link to={cta.link} className="cta shine" onClick={onClick}>{content}</Link>
    : <a href={cta.link} className="cta shine" onClick={onClick}>{content}</a>;
}

export default function SiteHeader() {
  const brand = useSite();
  const { pathname } = useLocation();
  const [data, setData] = useState({ menu: [], cta: null });
  const [scrolled, setScrolled] = useState(false);
  const drawer = useRef(null);

  useEffect(() => {
    apiRequest('public/header.php').then((result) => setData(result.header)).catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    // the drawer is for narrow screens only
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && drawer.current?.close();
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('scroll', onScroll);
      wide.removeEventListener('change', onWide);
    };
  }, []);

  const close = () => drawer.current.close();
  useEffect(() => drawer.current?.close(), [pathname]);

  const links = data.menu.map((item) => (
    <li key={item.page_key}>
      <NavLink to={pathFor(item.page_key)} end onClick={close}>{item.label}</NavLink>
    </li>
  ));
  const parts = brand.tagline ? brand.tagline.split(' | ') : [];

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="site-header-in">
        <Link to="/" className="site-brand">
          <img src={brand.logos.website} alt={brand.logoAlt} width="80" height="80" />
          <span className="site-names">
            <span className="site-name">{brand.displayName}</span>
            {parts.length > 0 && (
              <span className="site-tagline">
                {parts.map((part, index) => (
                  <span key={part}>{index > 0 && ' '}<span className="nowrap">{part}{index < parts.length - 1 && ' |'}</span></span>
                ))}
              </span>
            )}
          </span>
        </Link>
        <nav className="site-nav" aria-label="Main"><ul>{links}</ul></nav>
        <Cta cta={data.cta} />
        <button type="button" className="site-burger" aria-label="Open menu" onClick={() => drawer.current.showModal()}>
          <Menu size={26} />
        </button>
      </div>

      {/* A modal dialog traps focus, closes on Esc and returns focus to the menu button */}
      <dialog ref={drawer} className="site-drawer" aria-label="Menu" onClick={(e) => e.target === drawer.current && close()}>
        <div className="site-drawer-in">
          <button type="button" className="site-close" aria-label="Close menu" onClick={close}><X size={26} /></button>
          <nav aria-label="Main"><ul>{links}</ul></nav>
          <Cta cta={data.cta} onClick={close} />
        </div>
      </dialog>
    </header>
  );
}
