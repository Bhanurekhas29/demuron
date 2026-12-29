import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSite } from '../../config/SiteContext.jsx';
import { login } from '../../services/auth.js';
import Field from './Field.jsx';
import { UserIcon, LockIcon, EyeIcon, EyeOffIcon } from './Icons.jsx';

export default function LoginForm({ onForgot }) {
  const brand = useSite();
  const navigate = useNavigate();
  const [values, setValues] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [attempt, setAttempt] = useState(0); // restarts the shake animation
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const change = (event) => {
    const { id, value } = event.target;
    setValues((current) => ({ ...current, [id]: value }));
    setErrors((current) => ({ ...current, [id]: '' }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const next = {
      username: values.username.trim() ? '' : 'Enter your username or email',
      password: values.password ? '' : 'Enter your password',
    };
    setErrors(next);
    setFormError('');
    if (next.username || next.password) return;

    setLoading(true);
    try {
      await login(values.username.trim(), values.password);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setFormError(err.message);
      setAttempt((count) => count + 1);
      setLoading(false);
    }
  };

  return (
    <form key={attempt} className={`auth-form${attempt ? ' shake' : ''}`} onSubmit={submit} noValidate>
      <header className="auth-heading">
        <img src={brand.logos.company} alt="" width="72" />
        <h2>Welcome back</h2>
        <p>Log in to manage your {brand.displayName} website.</p>
      </header>

      <Field id="username" label="Username or email" icon={<UserIcon />} placeholder="Enter username or email"
        autoComplete="username" autoCapitalize="none" value={values.username} onChange={change} error={errors.username} />

      <Field id="password" label="Password" icon={<LockIcon />} placeholder="Enter password"
        type={visible ? 'text' : 'password'} autoComplete="current-password"
        value={values.password} onChange={change} error={errors.password}>
        <button type="button" className="eye" onClick={() => setVisible(!visible)}
          aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible}>
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </Field>

      <button type="button" className="text-link align-end" onClick={onForgot}>Forgot password?</button>

      {formError && <p className="form-error form-alert" role="alert">{formError}</p>}

      <button type="submit" className="btn submit" disabled={loading}>
        {loading && <span className="spinner" aria-hidden="true" />}
        {loading ? 'Logging in…' : 'Log in'}
      </button>
    </form>
  );
}
