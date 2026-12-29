import TabIcon from '../components/TabIcon.jsx';
import { useCallback, useEffect, useState } from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { apiRequest } from '../../services/api.js';
import { PageHeader, Card, Field, LoadState } from '../components/Form.jsx';

export default function HeaderPage() {
  const { admin, notify } = useOutletContext();
  const canEdit = admin.role === 'Super Admin' || Boolean(admin.permissions?.header?.edit);
  const canSee = admin.role === 'Super Admin' || Boolean(admin.permissions?.header?.view);
  const [data, setData] = useState(null);
  const [errors, setErrors] = useState({});
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('menu');

  const load = useCallback(() => {
    setLoadError('');
    apiRequest('header/index.php').then((result) => setData(result.header)).catch((err) => setLoadError(err.message));
  }, []);
  useEffect(load, [load]);

  if (!canSee) return <Navigate to="/admin/dashboard" replace />;
  if (!data) return <LoadState error={loadError} onRetry={load} />;

  const setItem = (index, change) => setData({ ...data, menu: data.menu.map((item, i) => (i === index ? { ...item, ...change } : item)) });
  const setCta = (change) => setData({ ...data, cta: { ...data.cta, ...change } });
  const move = (index, step) => {
    const menu = [...data.menu];
    [menu[index], menu[index + step]] = [menu[index + step], menu[index]];
    setData({ ...data, menu });
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const result = await apiRequest('header/save.php', { method: 'POST', body: data });
      setErrors({});
      notify(result.message);
    } catch (err) {
      setErrors(err.errors ?? {});
      // show the tab that holds the first marked field
      const first = Object.keys(err.errors ?? {})[0];
      if (first) setTab(first.startsWith('cta_') ? 'button' : 'menu');
      notify(err.message, 'error');
    }
    setSaving(false);
  };

  return (
    <form onSubmit={submit} noValidate>
      <PageHeader title="Header" description="The menu and button at the top of your website. Logo, name and tagline are in Brand & Credits." />
      <div className="side-tabs">
      <div className="tabs" role="tablist" aria-label="Header sections" aria-orientation="vertical">
        {[['menu', 'Menu'], ['button', 'Button']].map(([key, label]) => (
          <button type="button" key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}><TabIcon name={key} /> <span>{label}</span></button>
        ))}
      </div>
      <fieldset className="plain" disabled={!canEdit}>
        {tab === 'menu' && <Card title="Menu links">
          <p className="help">Change the name, order or visibility. The page each link opens is fixed.</p>
          <ul className="order-list">
            {data.menu.map((item, index) => (
              <li key={item.page_key}>
                <div className="control">
                  <input aria-label={`Menu link ${index + 1} name`} value={item.label} maxLength={40} onChange={(e) => setItem(index, { label: e.target.value })} />
                  {errors[`menu_${item.page_key}`] && <span className="form-error" role="alert">{errors[`menu_${item.page_key}`]}</span>}
                </div>
                <code className="link-path" title="The page this link opens">{item.page_key === 'home' ? '/' : `/${item.page_key}`}</code>
                <label className="check">
                  <input type="checkbox" checked={item.visible} onChange={(e) => setItem(index, { visible: e.target.checked })} />
                  <span>Visible</span>
                </label>
                <span className="order-buttons">
                  <button type="button" className="order-btn" aria-label={`Move ${item.label} up`} disabled={index === 0} onClick={() => move(index, -1)}><ArrowUp size={18} /></button>
                  <button type="button" className="order-btn" aria-label={`Move ${item.label} down`} disabled={index === data.menu.length - 1} onClick={() => move(index, 1)}><ArrowDown size={18} /></button>
                </span>
              </li>
            ))}
          </ul>
        </Card>}
        {tab === 'button' && <Card title="Button">
          <label className="check">
            <input type="checkbox" checked={data.cta.visible} onChange={(e) => setCta({ visible: e.target.checked })} />
            <span>Show the button</span>
          </label>
          <div className="grid">
            <Field label="Button text" error={errors.cta_label}>
              <input value={data.cta.label} maxLength={40} onChange={(e) => setCta({ label: e.target.value })} />
            </Field>
            <Field label="Button link" help="A page such as /contact-us, or a full https:// link." error={errors.cta_link}>
              <input value={data.cta.link} maxLength={255} onChange={(e) => setCta({ link: e.target.value })} />
            </Field>
          </div>
        </Card>}
        {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>}
      </fieldset>
      </div>
    </form>
  );
}
