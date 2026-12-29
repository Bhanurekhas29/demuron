import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { apiRequest } from '../../services/api.js';
import { mediaUrl } from '../../config/api.js';
import { RowButtons } from './Form.jsx';

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const TYPES = IMAGE_TYPES;

// Loading, editing and saving one home page section (a form with rows and an optional photo).
export function useSection({ loadPath, savePath, key, rows, notify }) {
  const [data, setData] = useState(null);
  const [file, setFile] = useState(null);
  const [rowFiles, setRowFiles] = useState({});
  const [errors, setErrors] = useState({});
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedLabel, setSavedLabel] = useState('');

  const load = () => {
    setLoadError('');
    apiRequest(loadPath).then((result) => { setData(result[key]); setSavedLabel(result[key].settings.label ?? ''); }).catch((err) => setLoadError(err.message));
  };
  useEffect(load, [loadPath, key]);

  const set = (name, value) => setData((now) => ({ ...now, settings: { ...now.settings, [name]: value } }));
  const setRows = (list) => { setData((now) => ({ ...now, [rows]: list })); setErrors({}); };

  const submit = async (event) => {
    event.preventDefault();
    const form = new FormData();
    form.append('data', JSON.stringify(data));
    if (file) form.append('image', file);
    Object.entries(rowFiles).forEach(([id, chosen]) => form.append(`card_${id}`, chosen));
    setSaving(true);
    try {
      const result = await apiRequest(savePath, { method: 'POST', body: form });
      setData(result[key]);
      setSavedLabel(result[key].settings.label ?? '');
      setFile(null);
      setRowFiles({});
      setErrors({});
      notify(result.message);
    } catch (err) {
      setErrors(err.errors ?? {});
      notify(err.message, 'error');
    }
    setSaving(false);
  };

  return { rowFiles, setRowFiles, savedLabel, data, set, setRows, file, setFile, errors, setErrors, loadError, load, saving, submit };
}

export function Show({ section, name, label }) {
  return (
    <label className="check">
      <input type="checkbox" checked={section.data.settings[name]} onChange={(e) => section.set(name, e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

export function ImagePicker({ section, title, hint }) {
  const { file, setFile, errors, setErrors, data } = section;
  const [preview, setPreview] = useState('');
  useEffect(() => {
    if (!file) return setPreview('');
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (chosen) => {
    if (!chosen) return;
    if (!TYPES.includes(chosen.type)) return setErrors({ ...errors, image: 'Use a JPG, PNG, WEBP or GIF image' });
    if (chosen.size > 2 * 1024 * 1024) return setErrors({ ...errors, image: 'The image must be 2 MB or smaller' });
    setErrors({ ...errors, image: '' });
    return setFile(chosen);
  };
  const src = preview || (data.settings.image ? mediaUrl(data.settings.image) : '');

  return (
    <div className="upload banner-upload">
      <strong>{title}</strong>
      <div className="preview">{src ? <img src={src} alt={`${title} preview`} /> : <span>No image</span>}</div>
      <div className="upload-actions">
        <label className="btn btn-outline">
          Change image
          <input type="file" accept={TYPES.join(',')} className="visually-hidden"
            onChange={(e) => { pick(e.target.files[0]); e.target.value = ''; }} />
        </label>
      </div>
      <p className="help">{hint} JPG, PNG, WEBP or GIF, up to 2 MB.</p>
      {errors.image && <p className="form-error" role="alert">{errors.image}</p>}
    </div>
  );
}

// An ordered list of "icon + name" rows.
export function IconRows({ section, rows, icons, errorKey }) {
  const list = section.data[rows];
  const change = (index, patch) => section.setRows(list.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  const move = (index, step) => {
    const next = [...list];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    section.setRows(next);
  };

  return (
    <>
      <ul className="order-list">
        {list.map((item, index) => (
          <li key={item.id} className="social-row">
            <div className="control short">
              <select aria-label={`Item ${index + 1} icon`} value={item.icon} onChange={(e) => change(index, { icon: e.target.value })}>
                {icons.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </div>
            <div className="control">
              <input aria-label={`Item ${index + 1} name`} value={item.label} maxLength={40} onChange={(e) => change(index, { label: e.target.value })} />
              {item.summary !== undefined && (
                <input aria-label={`Item ${index + 1} short line`} placeholder="Short line" value={item.summary} maxLength={120} onChange={(e) => change(index, { summary: e.target.value })} />
              )}
              {section.errors[`${errorKey}_${index}`] && <span className="form-error" role="alert">{section.errors[`${errorKey}_${index}`]}</span>}
            </div>
            <label className="check">
              <input type="checkbox" checked={item.visible} onChange={(e) => change(index, { visible: e.target.checked })} />
              <span>Visible</span>
            </label>
            <RowButtons name={item.label || 'item'} index={index} count={list.length} onMove={move}
              onRemove={(at) => section.setRows(list.filter((_, i) => i !== at))} />
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn-outline with-icon add-row" disabled={list.length >= 8}
        onClick={() => section.setRows([...list, { id: `new-${Date.now()}`, label: '', ...(errorKey === 'point' && { summary: '' }), icon: icons[0][0], visible: true }])}>
        <Plus size={18} /> Add item
      </button>
    </>
  );
}

// The photo of one card in a list.
export function CardPhoto({ file, path, onPick }) {
  const [preview, setPreview] = useState('');
  useEffect(() => {
    if (!file) return setPreview('');
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const src = preview || (path ? mediaUrl(path) : '');

  return (
    <label className="card-photo">
      {src ? <img src={src} alt="" /> : <span>No photo</span>}
      <span className="btn btn-outline">Change photo</span>
      <input type="file" accept={TYPES.join(',')} className="visually-hidden"
        onChange={(e) => { onPick(e.target.files[0]); e.target.value = ''; }} />
    </label>
  );
}
