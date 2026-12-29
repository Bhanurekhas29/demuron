import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { getCurrentAdmin } from '../../services/auth.js';

// The server decides who is logged in; nothing is trusted from browser storage.
export default function ProtectedRoute() {
  const [state, setState] = useState({ loading: true, admin: null });

  useEffect(() => {
    let active = true;
    getCurrentAdmin()
      .then((data) => active && setState({ loading: false, admin: data.admin }))
      .catch(() => active && setState({ loading: false, admin: null }));
    return () => {
      active = false;
    };
  }, []);

  if (state.loading) return <p className="page-center">Loading…</p>;
  if (!state.admin) return <Navigate to="/admin/login" replace />;
  return <Outlet context={{ admin: state.admin }} />;
}
