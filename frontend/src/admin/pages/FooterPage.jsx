import TabIcon from '../components/TabIcon.jsx';
import { useCallback, useEffect, useState } from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { apiRequest } from '../../services/api.js';
import { PageHeader, Card, Field, LoadState, RowButtons } from '../components/Form.jsx';

const TABS = [['about', 'About'], ['services', 'Services'], ['contact', 'Contact'], ['social', 'Social Media']];

export default function FooterPage() {
  const { admin, notify } = useOutletContext();
  const canEdit = admin.role === 'Super Admin' || Boolean(admin.permissions?.footer?.edit);
  const canSee = admin.role === 'Super Admin' || Boolean(admin.permissions?.footer?.view);
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('about');
  const [errors, setErrors] = useState({});
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    setLoadError('');
    apiRequest('footer/index.php').then((result) => setData(result.footer)).catch((err) => setLoadError(err.message));
  }, []);
  useEffect(load, [load]);

  if (!canSee) return <Navigate to="/admin/dashboard" replace />;
  if (!data) return <LoadState error={loadError} onRetry={load} />;

  const s = data.settings;
  const set = (name) => (event) => setData({ ...data, settings: { ...s, [name]: event.target.value } });
  const input = (name, label, props = {}, help) => (
    <Field label={label} help={help} error={errors[name]} wide={props.wide}>
      <input value={s[name]} onChange={set(name)} maxLength={props.max ?? 40} type={props.type} />
    </Field>
  );
  const area = (name, label, max, help) => (
    <Field wide label={label} help={help}>
      <textarea rows={3} value={s[name]} onChange={set(name)} maxLength={max} />
    </Field>
  );

  const show = (name, label) => (
    <label className="check">
      <input type="checkbox" checked={s[name]} onChange={(event) => setData({ ...data, settings: { ...s, [name]: event.target.checked } })} />
      <span>{label}</span>
    </label>
  );

  // Errors are keyed by row number, so they are cleared when rows change place.
  const setList = (list, items) => { setData({ ...data, [list]: items }); setErrors({}); };
  const change = (list, index, patch) => setData({ ...data, [list]: data[list].map((item, i) => (i === index ? { ...item, ...patch } : item)) });
  const move = (list) => (index, step) => {
    const items = [...data[list]];
    [items[index], items[index + step]] = [items[index + step], items[index]];
    setList(list, items);
  };
  const remove = (list) => (index) => setList(list, data[list].filter((_, i) => i !== index));
  const add = (list, item) => setList(list, [...data[list], { ...item, id: `new-${Date.now()}` }]);
  const rowError = (key) => errors[key] && <span className="form-error" role="alert">{errors[key]}</span>;

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const result = await apiRequest('footer/save.php', { method: 'POST', body: data });
      setData(result.footer);
      setErrors({});
      notify(result.message);
    } catch (err) {
      setErrors(err.errors ?? {});
      const first = Object.keys(err.errors ?? {})[0];
      if (first) setTab(first.startsWith('service_') ? 'services' : first.startsWith('social_') ? 'social' : 'contact');
      notify(err.message, 'error');
    }
    setSaving(false);
  };

  return (
    <form onSubmit={submit} noValidate>
      <PageHeader title="Footer" description="The bottom of your website. The logo and credit line are in Brand & Credits." />
      <div className="side-tabs">
        <div className="tabs" role="tablist" aria-label="Footer sections" aria-orientation="vertical">
          {TABS.map(([key, label]) => (
            <button type="button" key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}><TabIcon name={key === 'about' ? 'footerAbout' : key} /> <span>{label}</span></button>
          ))}
        </div>
        <fieldset className="plain" disabled={!canEdit}>
          {tab === 'about' && (
            <Card title="About">
              {show('show_about', 'Show the logo and description')}
              {show('show_links', 'Show Quick Links')}
              <div className="grid">
                {area('description', 'Company description', 400)}
                {input('links_heading', 'Quick links heading', {}, 'The links follow the Header menu.')}
              </div>
            </Card>
          )}

          {tab === 'services' && (
            <Card title="Services">
              {show('show_services', 'Show this section')}
              <div className="grid">{input('services_heading', 'Heading', { wide: true })}</div>
              <ul className="order-list">
                {data.services.map((item, index) => (
                  <li key={item.id}>
                    <div className="control">
                      <input aria-label={`Service ${index + 1}`} value={item.label} maxLength={80} onChange={(e) => change('services', index, { label: e.target.value })} />
                      <input aria-label={`Service ${index + 1} link`} placeholder="Link, such as /services" value={item.link} maxLength={255} onChange={(e) => change('services', index, { link: e.target.value })} />
                      {rowError(`service_${index}`)}
                    </div>
                    <label className="check">
                      <input type="checkbox" checked={item.visible} onChange={(e) => change('services', index, { visible: e.target.checked })} />
                      <span>Visible</span>
                    </label>
                    <RowButtons name={item.label || 'service'} index={index} count={data.services.length} onMove={move('services')} onRemove={remove('services')} />
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-outline with-icon add-row" onClick={() => add('services', { label: '', link: '/services', visible: true })}><Plus size={18} /> Add service</button>
            </Card>
          )}

          {tab === 'contact' && (
            <Card title="Contact">
              {show('show_contact', 'Show this section')}
              <div className="grid">
                {input('contact_heading', 'Heading', { wide: true })}
                {input('address_main', 'Address line 1', { wide: true, max: 200 })}
                {input('address_area', 'Address line 2', { wide: true, max: 200 }, 'The address opens in Google Maps.')}
                {area('address_details', 'Plot and registration details', 255)}
                {input('phone', 'Phone', { max: 30, type: 'tel' })}
                {input('phone_note', 'Phone note', { max: 30 })}
                {input('email', 'Email', { wide: true, max: 190, type: 'email' })}
                {input('email_subject', 'Email subject', { wide: true, max: 150 }, 'Filled in for the visitor when they click the email address.')}
                {area('email_body', 'Email message', 500)}
              </div>
            </Card>
          )}

          {tab === 'social' && (
            <Card title="Social Media">
              {show('show_social', 'Show this section')}
              <p className="help">A link without a URL is hidden on the website.</p>
              <ul className="order-list">
                {data.social.map((item, index) => (
                  <li key={item.id} className="social-row">
                    <div className="control short">
                      <input aria-label={`Link ${index + 1} title`} placeholder="Title" value={item.title} maxLength={40} onChange={(e) => change('social', index, { title: e.target.value })} />
                      {rowError(`social_title_${index}`)}
                    </div>
                    <div className="control">
                      <input type="url" aria-label={`${item.title || 'Link'} URL`} placeholder="https://" value={item.url} maxLength={255} onChange={(e) => change('social', index, { url: e.target.value })} />
                      {rowError(`social_url_${index}`)}
                    </div>
                    <RowButtons name={item.title || 'link'} index={index} count={data.social.length} onMove={move('social')} onRemove={remove('social')} />
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-outline with-icon add-row" onClick={() => add('social', { title: '', url: '' })}><Plus size={18} /> Add new social media link</button>
            </Card>
          )}
          {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>}
        </fieldset>
      </div>
    </form>
  );
}
