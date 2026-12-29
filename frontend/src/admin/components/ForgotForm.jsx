import { useState } from 'react';
import { useSite } from '../../config/SiteContext.jsx';
import { forgotPassword } from '../../services/auth.js';
import Field from './Field.jsx';
import { MailIcon } from './Icons.jsx';

export default function ForgotForm({ onBack }) {
  const brand = useSite();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await forgotPassword(email.trim());
      setMessage(data.message);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <form className="auth-form" onSubmit={submit} noValidate>
      <header className="auth-heading">
        <img src={brand.logos.company} alt="" width="72" />
        <h2>Forgot password?</h2>
        <p>Enter the email address of your account.</p>
      </header>

      <Field id="email" label="Email address" icon={<MailIcon />} type="email" placeholder="you@example.com"
        autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} />

      {message && <p className="form-note" role="status">{message}</p>}

      <button type="submit" className="btn submit" disabled={loading}>
        {loading && <span className="spinner" aria-hidden="true" />}
        {loading ? 'Sending…' : 'Send'}
      </button>
      <button type="button" className="text-link align-center" onClick={onBack}>Back to login</button>
    </form>
  );
}
