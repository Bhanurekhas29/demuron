// Brand details saved under Brand & Credits, with brand.js as the fallback.
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { brand } from './brand.js';
import { mediaUrl } from './api.js';
import { apiRequest } from '../services/api.js';

const SiteContext = createContext(null);

function merge(saved) {
  const name = saved?.website_name || brand.name;
  const logo = saved?.header_logo ? mediaUrl(saved.header_logo) : brand.logos.website;
  return {
    ...brand,
    name,
    displayName: name.toUpperCase(),
    tagline: saved ? saved.slogan : brand.tagline,
    logos: { company: logo, website: logo },
    logoAlt: saved?.logo_alt || '',
    favicon: saved?.favicon ? mediaUrl(saved.favicon) : brand.logos.website,
    footerLogo: saved?.footer_logo ? mediaUrl(saved.footer_logo) : logo,
    credit: saved?.credit_enabled && saved.credit_company ? { company: saved.credit_company, link: saved.credit_link } : null,
  };
}

export function SiteProvider({ children }) {
  const [saved, setSaved] = useState(null);

  const refresh = useCallback(() => {
    apiRequest('public/settings.php').then((data) => setSaved(data.brand)).catch(() => {});
  }, []);
  useEffect(refresh, [refresh]);

  const site = { ...merge(saved), refresh };
  useEffect(() => {
    const link = document.querySelector('link[rel="icon"]');
    if (link) link.href = site.favicon;
  }, [site.favicon]);

  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
