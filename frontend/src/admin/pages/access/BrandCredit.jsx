import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { getBrand, saveBrand } from '../../../services/access.js';
import { mediaUrl } from '../../../config/api.js';
import { useSite } from '../../../config/SiteContext.jsx';
import { PageHeader, Card, Field, LoadState } from '../../components/Form.jsx';

const SLOTS = [
  { key: 'header_logo', label: 'Header logo', help: 'Shown at the top of the website.' },
  { key: 'footer_logo', label: 'Footer logo', help: 'Shown in the website footer.', dark: true },
  { key: 'favicon', label: 'Favicon', help: 'Square image shown on the browser tab.' },
];
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

function LogoBlock({ slot, saved, file, removed, error, onPick, onRemove }) {
  const [preview, setPreview] = useState('');
  useEffect(() => {
    if (!file) return setPreview('');
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const src = preview || (!removed && saved ? mediaUrl(saved) : '');

  return (
    <div className="upload">
      <strong>{slot.label}</strong>
      <div className={`preview${slot.dark ? ' dark' : ''}`}>
        {src ? <img src={src} alt={`${slot.label} preview`} /> : <span>Using the default logo</span>}
      </div>
      <div className="upload-actions">
        <label className="btn btn-outline">
          Change
          <input type="file" accept={TYPES.join(',')} className="visually-hidden"
            onChange={(e) => { onPick(e.target.files[0]); e.target.value = ''; }} />
        </label>
        <button type="button" className="btn btn-outline danger" disabled={!src} onClick={onRemove}>Remove</button>
      </div>
      <p className="help">{slot.help} JPG, PNG, WEBP or GIF, up to 2 MB.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}

export default function BrandCredit() {
  const { notify } = useOutletContext();
  const site = useSite();
  const [values, setValues] = useState(null);
  const [files, setFiles] = useState({});
  const [removed, setRemoved] = useState({});
  const [errors, setErrors] = useState({});
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    setLoadError('');
    getBrand().then((data) => setValues(data.brand)).catch((err) => setLoadError(err.message));
  }, []);
  useEffect(load, [load]);

  if (!values) return <LoadState error={loadError} onRetry={load} />;

  const set = (name, value) => {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const pick = (key, file) => {
    if (!file) return;
    if (!TYPES.includes(file.type)) return setErrors({ ...errors, [key]: 'Use a JPG, PNG, WEBP or GIF image' });
    if (file.size > 2 * 1024 * 1024) return setErrors({ ...errors, [key]: 'The image must be 2 MB or smaller' });
    setErrors({ ...errors, [key]: '' });
    setFiles({ ...files, [key]: file });
    return setRemoved({ ...removed, [key]: false });
  };

  const submit = async (event) => {
    event.preventDefault();
    const form = new FormData();
    for (const name of ['website_name', 'slogan', 'logo_alt', 'credit_company', 'credit_link']) form.append(name, values[name]);
    form.append('credit_enabled', values.credit_enabled ? '1' : '0');
    Object.entries(files).forEach(([key, file]) => file && form.append(key, file));
    Object.entries(removed).forEach(([key, on]) => on && form.append(`remove_${key}`, '1'));
    setSaving(true);
    try {
      const data = await saveBrand(form);
      setValues(data.brand);
      setFiles({});
      setRemoved({});
      setErrors({});
      site.refresh();
      notify(data.message);
    } catch (err) {
      setErrors(err.errors ?? {});
      notify(err.message, 'error');
    }
    setSaving(false);
  };

  return (
    <form onSubmit={submit} noValidate>
      <PageHeader title="Brand & Credits" description="Logos, favicon and name used across your website." />
      <Card title="Brand">
        <div className="grid">
          <Field label="Website name *" error={errors.website_name}>
            <input value={values.website_name} maxLength={100} onChange={(e) => set('website_name', e.target.value)} />
          </Field>
          <Field label="Slogan" help="A short line shown under the website name.">
            <input value={values.slogan} maxLength={150} onChange={(e) => set('slogan', e.target.value)} />
          </Field>
          <Field label="Logo description (alt text)" help="Describes the header logo for search engines and screen readers.">
            <input value={values.logo_alt} maxLength={150} onChange={(e) => set('logo_alt', e.target.value)} />
          </Field>
        </div>
        <div className="uploads">
          {SLOTS.map((slot) => (
            <LogoBlock key={slot.key} slot={slot} saved={values[slot.key]} file={files[slot.key]} removed={removed[slot.key]}
              error={errors[slot.key]} onPick={(file) => pick(slot.key, file)}
              onRemove={() => { setFiles({ ...files, [slot.key]: null }); setRemoved({ ...removed, [slot.key]: true }); }} />
          ))}
        </div>
      </Card>

      <Card title="Credits">
        <label className="check">
          <input type="checkbox" checked={values.credit_enabled} onChange={(e) => set('credit_enabled', e.target.checked)} />
          <span>Designed &amp; Developed by {values.credit_company && values.credit_link
            ? <a href={values.credit_link} target="_blank" rel="noopener noreferrer">{values.credit_company}</a>
            : values.credit_company || '[company name]'}</span>
        </label>
        <p className="help">When ticked, this line appears in a separate row at the bottom of the website footer.</p>
        {values.credit_enabled && (
          <div className="grid">
            <Field label="Company name *" error={errors.credit_company}>
              <input value={values.credit_company} maxLength={100} onChange={(e) => set('credit_company', e.target.value)} />
            </Field>
            <Field label="Company link *" error={errors.credit_link}>
              <input type="url" placeholder="https://" value={values.credit_link} maxLength={255} onChange={(e) => set('credit_link', e.target.value)} />
            </Field>
          </div>
        )}
      </Card>
      <div className="save-row"><button type="submit" className="btn" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>
    </form>
  );
}
