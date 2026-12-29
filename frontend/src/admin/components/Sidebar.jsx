import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useSite } from '../../config/SiteContext.jsx';
import { menu, groups, canView } from '../config/menu.js';
import './sidebar.css';

export default function Sidebar({ admin, unread, open, onClose, collapsed, onCollapse }) {
  const brand = useSite();
  const closeButton = useRef(null);
  const [tip, setTip] = useState(null);

  // Names for the icon-only menu. Positioned outside the scrolling list so it is not clipped.
  const showTip = (label) => (event) => {
    if (!collapsed || !window.matchMedia('(min-width: 1024px)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    setTip({ label, top: box.top + box.height / 2, left: box.right + 16 });
  };
  const hideTip = () => setTip(null);

  // Phone and tablet drawer: Esc closes it, and the page behind does not scroll.
  useEffect(() => {
    if (!open) return undefined;
    const opener = document.activeElement;
    const onKey = (event) => event.key === 'Escape' && onClose();
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && onClose();
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    document.body.style.overflow = 'hidden';
    const focus = setTimeout(() => closeButton.current?.focus(), 50);
    return () => {
      clearTimeout(focus);
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      document.body.style.overflow = '';
      opener?.focus();
    };
  }, [open, onClose]);

  return (
    <>
      <div className={`overlay${open ? ' show' : ''}`} onClick={onClose} />
      <aside className={`sidebar${open ? ' open' : ''}${collapsed ? ' collapsed' : ''}`} aria-label="Admin menu">
        <div className="side-head">
          <div className="logo-card"><img src={brand.logos.website} alt={`${brand.name} logo`} width="62" /></div>
          <strong className="side-name">{brand.displayName}</strong>
          <span className="side-tagline">
            {brand.tagline.split(' | ').map((part, index) => (
              <span key={part}>{index > 0 && ' '}<span className="nowrap">{part}{index < brand.tagline.split(' | ').length - 1 && ' |'}</span></span>
            ))}
          </span>
          <span className="side-sub">ADMIN PANEL</span>
          <button type="button" className="side-btn fold" onClick={onCollapse}
            aria-label={collapsed ? 'Expand menu' : 'Collapse menu'} title={collapsed ? 'Expand menu' : 'Collapse menu'}>
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          <button type="button" className="side-btn drawer-close" ref={closeButton} onClick={onClose} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="side-menu" onScroll={hideTip}>
          {Object.entries(groups).map(([group, title]) => {
            const entries = menu.filter((entry) => entry.group === group && canView(admin, entry));
            if (!entries.length) return null;
            return (
              <div key={group}>
                {title && <h2 className="side-group"><span>{title}</span></h2>}
                <ul>
                  {entries.map(({ key, label, icon: Icon, route }) => (
                    <li key={key}>
                      <NavLink to={route} className="side-link" onClick={onClose} aria-label={label}
                        onMouseEnter={showTip(label)} onMouseLeave={hideTip} onFocus={showTip(label)} onBlur={hideTip}>
                        <Icon size={19} aria-hidden="true" />
                        <span className="side-label">{label}</span>
                        {key === 'enquiries' && unread > 0 && <span className="side-count">{unread > 99 ? '99+' : unread}</span>}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>
      </aside>
      {collapsed && tip && <div className="side-tip" style={{ top: tip.top, left: tip.left }} aria-hidden="true">{tip.label}</div>}
    </>
  );
}
