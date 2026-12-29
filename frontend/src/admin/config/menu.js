// The whole admin menu. Adding a page means adding one entry here.
// The keys are stable page keys, also used for permissions: never rename them.
import {
  LayoutDashboard, Inbox, Users, Palette, SearchCheck, Mail, House, Info, Wrench,
  Building2, Phone, PanelTop, PanelBottom, MessageCircle, FileText,
} from 'lucide-react';

export const groups = { main: null, access: 'Access Control', pages: 'Pages' };

// actions and seo must match backend/config/pages.php
export const ACTIONS = ['view', 'add', 'edit', 'delete'];
const item = (key, label, icon, route, group, extra) => ({ key, label, icon, route: `/admin/${route}`, group, actions: ACTIONS, ...extra });
const page = (key, label, icon, extra) => item(key, label, icon, `pages/${key}`, 'pages', extra);
const viewEdit = ['view', 'edit'];
const seo = { seo: true };

export const menu = [
  item('dashboard', 'Dashboard', LayoutDashboard, 'dashboard', 'main', { actions: ['view'] }),
  item('enquiries', 'Enquiries', Inbox, 'enquiries', 'main', { actions: ['view', 'edit'] }),
  item('users', 'Users', Users, 'access-control/users', 'access'),
  item('brand', 'Brand & Credits', Palette, 'access-control/brand', 'access'),
  item('seo', 'SEO Settings', SearchCheck, 'access-control/seo', 'access'),
  item('email', 'Email Settings', Mail, 'access-control/email', 'access'),
  page('home', 'Home', House, seo),
  page('about-us', 'About Us', Info, seo),
  page('services', 'Services', Wrench, seo),
  page('projects', 'Projects', Building2, seo),
  page('contact-us', 'Contact Us', Phone, { seo: true, actions: viewEdit }),
  page('header', 'Header', PanelTop, { actions: viewEdit }),
  page('footer', 'Footer', PanelBottom, { actions: viewEdit }),
  page('floating-icons', 'Floating Icons', MessageCircle),
  page('legal-pages', 'Legal Pages', FileText),
];

// Hiding is for convenience only; the backend checks permissions on every request.
export function canView(admin, entry) {
  if (admin.role === 'Super Admin' || entry.key === 'dashboard') return true;
  if (entry.group === 'access') return false;
  return Boolean(admin.permissions?.[entry.key]?.view);
}

export const findPage = (pathname) => menu.find((entry) => entry.route === pathname.replace(/\/+$/, ''));
