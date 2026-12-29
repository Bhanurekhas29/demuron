import { Outlet } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import FloatingButtons from '../components/FloatingButtons.jsx';
import useMotion from '../hooks/useMotion.js';

export default function PublicLayout() {
  useMotion();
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
