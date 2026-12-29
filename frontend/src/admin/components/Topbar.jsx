import { useLocation } from 'react-router-dom';
import { brand } from '../../config/brand.js';
import { findPage, groups, canView } from '../config/menu.js';
import SearchBox from './SearchBox.jsx';
import Bell from './Bell.jsx';
import ProfileMenu from './ProfileMenu.jsx';
import { ArrowOutIcon, MenuIcon } from './Icons.jsx';

export default function Topbar({ menuOpen, onMenuClick, onSessionEnd, onUnread, ...profile }) {
  const { pathname } = useLocation();
  const page = findPage(pathname);
  const title = page?.label ?? 'Page';
  const group = page && groups[page.group];

  return (
    <header className="topbar">
      <button type="button" className="icon-btn hamburger" aria-label="Menu" aria-expanded={menuOpen} onClick={onMenuClick}><MenuIcon /></button>
      <nav className="crumb" aria-label="Breadcrumb">
        <span className="crumb-root">Admin / {group && `${group} / `}</span>
        <strong aria-current="page">{title}</strong>
      </nav>
      <SearchBox />
      <div className="tools">
        <a className="icon-btn has-tip view-site" href={brand.websiteUrl} target="_blank" rel="noopener noreferrer"
          aria-label="View website" data-tip="View website">
          <ArrowOutIcon />
        </a>
        {canView(profile.admin, { key: 'enquiries' }) && <Bell canEdit={profile.admin.role === 'Super Admin' || Boolean(profile.admin.permissions?.enquiries?.edit)}
          timeFormat={profile.timeFormat} onSessionEnd={onSessionEnd} onCount={onUnread} />}
        <ProfileMenu {...profile} />
      </div>
    </header>
  );
}
