import { Navigate, useLocation, useOutletContext } from 'react-router-dom';
import { findPage, canView } from '../config/menu.js';

// Stands in until the page is built. Shows only the page title.
export default function Placeholder() {
  const { pathname } = useLocation();
  const { admin } = useOutletContext();
  const entry = findPage(pathname);

  if (!entry || !canView(admin, entry)) return <Navigate to="/admin/dashboard" replace />;
  return <h1>{entry.label}</h1>;
}
