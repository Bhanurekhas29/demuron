import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Enquiries from './pages/Enquiries.jsx';
import Placeholder from './pages/Placeholder.jsx';
import SuperAdminOnly from './components/SuperAdminOnly.jsx';
import Users from './pages/access/Users.jsx';
import BrandCredit from './pages/access/BrandCredit.jsx';
import SeoSettings from './pages/access/SeoSettings.jsx';
import EmailSettings from './pages/access/EmailSettings.jsx';
import HeaderPage from './pages/HeaderPage.jsx';
import FooterPage from './pages/FooterPage.jsx';
import HomePage from './pages/HomePage.jsx';
import FloatingPage from './pages/FloatingPage.jsx';
import SectionsPage from './pages/SectionsPage.jsx';
import { menu } from './config/menu.js';
import './admin.css';

const built = {
  dashboard: <Dashboard />,
  enquiries: <Enquiries />,
  users: <Users />,
  brand: <BrandCredit />,
  seo: <SeoSettings />,
  email: <EmailSettings />,
  header: <HeaderPage />,
  footer: <FooterPage />,
  home: <HomePage />,
  'floating-icons': <FloatingPage />,
  'contact-us': <SectionsPage key="contact-us" page="contact-us" />,
  'about-us': <SectionsPage key="about-us" page="about-us" />,
  projects: <SectionsPage key="projects" page="projects" />,
  services: <SectionsPage key="services" page="services" />,
};

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          {menu.map(({ key, route, group }) => (
            <Route key={key} path={route.replace('/admin/', '')}
              element={group === 'access' ? <SuperAdminOnly>{built[key]}</SuperAdminOnly> : built[key] ?? <Placeholder />} />
          ))}
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
  );
}
