import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import FloatingButtons from '../components/FloatingButtons.jsx';
import useMotion from '../hooks/useMotion.js';

export default function PublicLayout() {
  useMotion();
  // A new page starts at its top; links to a part of a page are handled by that page
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return (
    <>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <FloatingButtons />
    </>
  );
}
