import { useCallback, useEffect, useState } from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { apiRequest } from '../../services/api.js';
import { PageHeader, Card, Field, LoadState } from '../components/Form.jsx';

const TABS = [['whatsapp', 'WhatsApp', MessageCircle], ['call', 'Call', Phone], ['email', 'Email', Mail]];

export default function FloatingPage() {
  const { admin, notify } = useOutletContext();
  const isSuper = admin.role === 'Super Admin';
  const canEdit = isSuper || Boolean(admin.permissions?.['floating-icons']?.edit);
  const canSee = isSuper || Boolean(admin.permissions?.['floating-icons']?.view);
  const [data, setData] = useState(null);
  const [errors, setErrors] = useState({});
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('whatsapp');

  const load = useCallback(() => {
    setLoadError('');
    apiRequest('floating/index.php').then((result) => setData(result.floating)).catch((err) => setLoadError(err.message));
  }, []);
  useEffect(load, [load]);

  if (!canSee) return <Navigate to="/admin/dashboard" replace />;
  if (!data) return <LoadState error={loadError} onRetry={load} />;

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const result = await apiRequest('floating/save.php', { method: 'POST', body: { settings: data } });
      setData(result.floating);
      setErrors({});
      notify(result.message);
    } catch (err) {
      setErrors(err.errors ?? {});
      // show the tab that holds the first marked field
      const first = Object.keys(err.errors ?? {})[0];
      if (first) setTab(first.startsWith('whatsapp') ? 'whatsapp' : first === 'phone' ? 'call' : 'email');
      notify(err.message, 'error');
    }
    setSaving(false);
  };

  const show = (name, label) => (
    <label className="check">
      <input type="checkbox" checked={data[name]} onChange={(e) => setData({ ...data, [name]: e.target.checked })} />
      <span>{label}</span>
    </label>
  );
  const input = (name, label, max, help, rows) => {
    const props = { value: data[name], maxLength: max, onChange: (e) => setData({ ...data, [name]: e.target.value }) };
    return (
      <Field label={label} help={help} error={errors[name]}>
        {rows ? <textarea rows={rows} {...props} /> : <input {...props} />}
      </Field>
    );
  };

  return (
    <form onSubmit={submit} noValidate>
      <PageHeader title="Floating Icons" description="The round contact buttons that stay in the corner of your website. On phones, visitors can drag them out of the way." />
      <div className="side-tabs">
        <div className="tabs" role="tablist" aria-label="Floating icons" aria-orientation="vertical">
          {TABS.map(([key, label, Icon]) => (
            <button type="button" key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}><Icon size={18} aria-hidden="true" /> <span>{label}</span></button>
          ))}
        </div>
        <fieldset className="plain" disabled={!canEdit}>
          {tab === 'whatsapp' && <Card title="WhatsApp button">
            {show('show_whatsapp', 'Show the WhatsApp button')}
            {input('whatsapp_number', 'WhatsApp number', 20, 'With the country code, for example 971501234567.')}
            {input('whatsapp_message', 'Message already typed for the visitor', 500, undefined, 3)}
          </Card>}
          {tab === 'call' && <Card title="Call button">
            {show('show_call', 'Show the Call button')}
            {input('phone', 'Phone number', 30)}
          </Card>}
          {tab === 'email' && <Card title="Email button">
            {show('show_email', 'Show the Email button')}
            <p className="help">Clicking it shows two choices: Gmail (the phone’s mail app on phones) and Copy email.</p>
            {input('email', 'Email address', 190)}
            {input('email_subject', 'Subject already filled in', 150)}
            {input('email_body', 'Message already filled in', 500, undefined, 4)}
          </Card>}
          {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>}
        </fieldset>
      </div>
    </form>
  );
}
