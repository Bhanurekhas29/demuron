// Brand settings. Colors and fonts live in styles/theme.css and are referenced here.
export const brand = {
  name: 'Demuron',
  displayName: 'DEMURON',
  tagline: 'Construction | Maintenance | Interior Fit-Out',
  logos: {
    company: '/images/demuron-logo.png',
    website: '/images/demuron-logo.png',
  },
  colors: {
    primary: 'var(--color-primary)',
    secondary: 'var(--color-secondary)',
    accent: 'var(--color-accent)',
    background: 'var(--color-background)',
    text: 'var(--color-text)',
  },
  font: 'var(--font-main)',
  // Opened by "View website". Set VITE_WEBSITE_URL to the real domain at go-live.
  websiteUrl: import.meta.env.VITE_WEBSITE_URL || '/',
  searchPlaceholder: 'Search enquiries, projects, services...',
  login: {
    badge: 'ADMIN PANEL',
    headline: 'Building Excellence.',
    headlineAccent: 'Powering Possibilities.',
    description: 'Manage your website content and enquiries in one place.',
    brandImage: '/images/login-corporate-plaza.jpg',
    formImage: '/images/login-skyline.jpg',
  },
  dateTime: {
    timeZone: 'Asia/Dubai',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12', // '12' or '24'
  },
};
