import { Navigate, Outlet, useOutletContext } from 'react-router-dom';

export default function SuperAdminOnly({ children }) {
  const { admin } = useOutletContext();
  if (admin.role !== 'Super Admin') return <Navigate to="/admin/dashboard" replace />;
  return children ?? <Outlet />;
}
