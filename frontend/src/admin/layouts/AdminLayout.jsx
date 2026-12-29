import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import { useSite } from '../../config/SiteContext.jsx';
import Toast from '../components/Toast.jsx';
import '../components/forms.css';
import Sidebar from '../components/Sidebar.jsx';
import { logout, saveTimeFormat } from '../../services/auth.js';
import Topbar from '../components/Topbar.jsx';
import ChangePassword from '../components/ChangePassword.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';

export default function AdminLayout() {
  const context = useOutletContext();
  const brand = useSite();
  const [toast, setToast] = useState(null);
  const notify = useCallback((message, type = 'success') => setToast({ message, type, id: Date.now() }), []);
  const clearToast = useCallback(() => setToast(null), []);
  const navigate = useNavigate();
  const [timeFormat, setTimeFormat] = useState(context.admin.time_format);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialog, setDialog] = useState(null); // 'password' | 'logout'
  const [error, setError] = useState('');
  const [unread, setUnread] = useState(0);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('adminSidebar') === 'collapsed');
  const { pathname } = useLocation();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const previous = document.title;
    document.title = `${brand.name} | Admin Panel`;
    return () => { document.title = previous; };
  }, [pathname, brand.name]);

  const toggleCollapsed = () => {
    localStorage.setItem('adminSidebar', collapsed ? 'open' : 'collapsed');
    setCollapsed(!collapsed);
  };

  const toLogin = useCallback(() => navigate('/admin/login', { replace: true }), [navigate]);

  const changeTimeFormat = async (format) => {
    const previous = timeFormat;
    setTimeFormat(format);
    setError('');
    try {
      await saveTimeFormat(format);
    } catch (err) {
      setTimeFormat(previous);
      setError(err.message);
    }
  };

  const handleLogout = async () => {
    setDialog(null);
    try {
      await logout();
      toLogin();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="admin">
      <Sidebar admin={context.admin} unread={unread} open={menuOpen} onClose={closeMenu}
        collapsed={collapsed} onCollapse={toggleCollapsed} />
      <div className="admin-main">
        <Topbar
          menuOpen={menuOpen}
          onUnread={setUnread}
          admin={context.admin}
          timeFormat={timeFormat}
          onTimeFormat={changeTimeFormat}
          onChangePassword={() => setDialog('password')}
          onLogout={() => setDialog('logout')}
          onMenuClick={() => setMenuOpen(!menuOpen)}
          onSessionEnd={toLogin}
        />
        {error && <p className="form-error admin-error" role="alert">{error}</p>}
        <main className="admin-content">
          <Outlet context={{ ...context, timeFormat, notify }} />
        </main>
      </div>
      <Toast toast={toast} onDone={clearToast} />
      {dialog === 'password' && <ChangePassword onClose={() => setDialog(null)} />}
      <ConfirmDialog
        open={dialog === 'logout'}
        message="Are you sure you want to log out?"
        confirmLabel="Log out"
        onConfirm={handleLogout}
        onCancel={() => setDialog(null)}
      />
    </div>
  );
}
