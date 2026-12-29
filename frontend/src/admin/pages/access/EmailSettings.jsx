import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { getEmail, saveEmail, sendTestEmail } from '../../../services/access.js';
import { PageHeader, Card, Field, PasswordInput, LoadState } from '../../components/Form.jsx';

const PROVIDERS = {
  gmail: { smtp_host: 'smtp.gmail.com', smtp_port: 587, encryption: 'tls' },
  hostinger: { smtp_host: 'smtp.hostinger.com', smtp_port: 465, encryption: 'ssl' },
  other: { smtp_host: '', smtp_port: 587, encryption: 'tls' },
};

const PROVIDER_HELP = {
  gmail: 'Gmail needs an app password, not your normal password.',
  hostinger: 'Port 465 uses SSL. Port 587 uses TLS.',
  other: 'Enter the SMTP host and port given by your email provider.',
};

export default function EmailSettings() {
  const { notify } = useOutletContext();
  const [values, setValues] = useState(null);
  const [errors, setErrors] = useState({});
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [testTo, setTestTo] = useState(''); // always starts empty
  const [test, setTest] = useState({ status: 'idle', message: '' });

  const load = useCallback(() => {
    setLoadError('');
    getEmail().then((data) => setValues({ ...data.settings, password: '' })).catch((err) => setLoadError(err.message));
  }, []);
  useEffect(load, [load]);

  if (!values) return <LoadState error={loadError} onRetry={load} />;

  const set = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };
  const input = (name, props) => <input value={values[name]} maxLength={190} onChange={(e) => set(name, e.target.value)} {...props} />;

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const data = await saveEmail(values);
      notify(data.message);
      setErrors({});
      load();
    } catch (err) {
      setErrors(err.errors ?? {});
      notify(err.message, 'error');
    }
    setSaving(false);
  };

  const runTest = async () => {
    setTest({ status: 'sending', message: '' });
    try {
      const data = await sendTestEmail(testTo.trim());
      setTest({ status: 'ok', message: data.message });
    } catch (err) {
      setTest({ status: 'failed', message: err.message });
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <PageHeader title="Email Settings" description="The mail account your website uses to send emails." />
      <Card title="Mail server">
        <div className="grid">
          <Field label="Provider" help={PROVIDER_HELP[values.provider]}>
            <select value={values.provider} onChange={(e) => setValues({ ...values, provider: e.target.value, ...PROVIDERS[e.target.value] })}>
              <option value="gmail">Gmail</option>
              <option value="hostinger">Hostinger</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="SMTP host" error={errors.smtp_host}>{input('smtp_host')}</Field>
          <Field label="Port" error={errors.smtp_port}>{input('smtp_port', { type: 'number', min: 1, max: 65535 })}</Field>
          <Field label="Encryption">
            <select value={values.encryption} onChange={(e) => set('encryption', e.target.value)}>
              <option value="tls">TLS/STARTTLS</option>
              <option value="ssl">SSL</option>
            </select>
          </Field>
          <Field label="Email ID" error={errors.email_id}>{input('email_id', { type: 'email', autoComplete: 'off' })}</Field>
          <Field label="Password" error={errors.password} help={values.has_password ? 'A password is saved. Leave blank to keep it.' : undefined}>
            <PasswordInput value={values.password} autoComplete="new-password" placeholder={values.has_password ? '••••••••' : ''}
              onChange={(e) => set('password', e.target.value)} />
          </Field>
        </div>
      </Card>

      <Card title="Sender">
        <div className="grid">
          <Field label="From name">{input('from_name')}</Field>
          <Field label="From email" help="Usually the same as the Email ID." error={errors.from_email}>{input('from_email', { type: 'email' })}</Field>
          <Field label="Reply-to email" help="Optional." error={errors.reply_to}>{input('reply_to', { type: 'email' })}</Field>
          <Field label="Send new enquiries to" help="Receives the email when someone fills the contact form. If empty, the From email is used." error={errors.notify_to}>
            {input('notify_to', { type: 'email' })}
          </Field>
        </div>
      </Card>

      <Card title="Test email">
        <p className="help">Use this to check that your email ID and password work. It sends one sample message using the settings you have saved, so save your changes first. Nothing else is sent.</p>
        <div className="test-row">
          <Field label="Send test to" help="Check the spam folder too.">
            <input type="email" value={testTo} maxLength={190} onChange={(e) => setTestTo(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); runTest(); } }} />
          </Field>
          <button type="button" className="btn btn-outline" onClick={runTest} disabled={test.status === 'sending'}>
            {test.status === 'sending' ? 'Sending…' : 'Send test email'}
          </button>
        </div>
        {test.message && <p className={test.status === 'ok' ? 'form-ok' : 'form-error'} role="status">{test.message}</p>}
      </Card>
      <div className="save-row"><button type="submit" className="btn" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>
    </form>
  );
}
