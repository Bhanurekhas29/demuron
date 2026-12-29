import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSite } from '../../config/SiteContext.jsx';
import { getCurrentAdmin } from '../../services/auth.js';
import LoginForm from '../components/LoginForm.jsx';
import ForgotForm from '../components/ForgotForm.jsx';
import './login.css';

export default function Login() {
  const navigate = useNavigate();
  const brand = useSite();
  const [forgot, setForgot] = useState(false);
  const { login: text } = brand;

  useEffect(() => {
    document.title = `${brand.name} | Admin Panel`;
  }, [brand.name]);

  // Someone who is already logged in goes straight to the dashboard.
  useEffect(() => {
    let active = true;
    getCurrentAdmin()
      .then(() => active && navigate('/admin/dashboard', { replace: true }))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [navigate]);

  return (
    <main className="login">
      <section className="login-brand" style={{ '--photo': `url(${text.brandImage})` }}>
        <div className="login-lockup">
          <img src={brand.logos.website} alt={`${brand.name} logo`} width="52" />
          <span>{brand.displayName}</span>
        </div>
        <p className="login-label">{text.badge}</p>
        <h1>{text.headline} <span>{text.headlineAccent}</span></h1>
        <p className="login-description">{text.description}</p>
      </section>

      <section className="login-panel" style={{ '--backdrop': `url(${text.formImage})` }}>
        {forgot
          ? <ForgotForm onBack={() => setForgot(false)} />
          : <LoginForm onForgot={() => setForgot(true)} />}
        <p className="login-footer">© {new Date().getFullYear()} {brand.displayName}. All rights reserved.</p>
      </section>
    </main>
  );
}
