import TabIcon from '../../components/TabIcon.jsx';
import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { getSeo, saveSeo } from '../../../services/access.js';
import { menu } from '../../config/menu.js';
import { PageHeader, Card, Field, LoadState } from '../../components/Form.jsx';
import TagInput from '../../components/TagInput.jsx';

const pages = menu.filter((entry) => entry.seo);
const EMPTY = { meta_title: '', meta_description: '', primary_keywords: '', secondary_keywords: '' };

export default function SeoSettings() {
  const { notify } = useOutletContext();
  const [values, setValues] = useState(null);
  const [active, setActive] = useState(pages[0].key);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    setError('');
    getSeo().then((data) => setValues(data.pages)).catch((err) => setError(err.message));
  }, []);
  useEffect(load, [load]);

  if (!values) return <LoadState error={error} onRetry={load} />;

  const current = { ...EMPTY, ...values[active] };
  const set = (name, value) => setValues({ ...values, [active]: { ...current, [name]: value } });
  const label = pages.find((entry) => entry.key === active).label;

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const data = await saveSeo({ ...current, page_key: active });
      notify(data.message);
    } catch (err) {
      notify(err.message, 'error');
    }
    setSaving(false);
  };

  return (
    <form onSubmit={submit} noValidate>
      <PageHeader title="SEO Settings" description="How each page appears in Google and when shared." />
      <div className="side-tabs seo-layout">
        <div className="tabs" role="tablist" aria-label="Pages" aria-orientation="vertical">
          {pages.map((entry) => (
            <button type="button" key={entry.key} role="tab" aria-selected={entry.key === active} onClick={() => setActive(entry.key)}><TabIcon name={entry.key} /> <span>{entry.label}</span>
            </button>
          ))}
        </div>
        <Card title={`${label} page`}>
          <div className="grid">
            <Field wide label="Meta title" help={`Recommended 50 to 60 characters · ${current.meta_title.length} used`}>
              <input value={current.meta_title} maxLength={120} onChange={(e) => set('meta_title', e.target.value)} />
            </Field>
            <Field wide label="Meta description" help={`Recommended 150 to 160 characters · ${current.meta_description.length} used`}>
              <textarea rows={3} value={current.meta_description} maxLength={320} onChange={(e) => set('meta_description', e.target.value)} />
            </Field>
            <TagInput key={`${active}-primary`} label="Primary keywords" value={current.primary_keywords} onChange={(v) => set('primary_keywords', v)} />
            <TagInput key={`${active}-secondary`} label="Secondary keywords" value={current.secondary_keywords} onChange={(v) => set('secondary_keywords', v)} />
          </div>
        </Card>
      </div>
      <div className="save-row"><button type="submit" className="btn" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>
    </form>
  );
}
