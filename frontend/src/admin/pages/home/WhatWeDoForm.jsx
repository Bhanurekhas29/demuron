import { useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Card, Field, LoadState, RowButtons } from '../../components/Form.jsx';
import { useSection, Show, CardPhoto, IMAGE_TYPES } from '../../components/HomeParts.jsx';

const ICONS = [['worker', 'Worker helmet'], ['wrench', 'Wrench'], ['sofa', 'Sofa'], ['building', 'Building'], ['gear', 'Gear'], ['hammer', 'Hammer']];

export default function WhatWeDoForm({ canEdit, notify, onName }) {
  const section = useSection({ loadPath: 'home/whatwedo.php', savePath: 'home/save-whatwedo.php', key: 'whatwedo', rows: 'cards', notify });
  const { data, set, errors, savedLabel, rowFiles, setRowFiles } = section;
  useEffect(() => { if (savedLabel) onName(savedLabel); }, [savedLabel, onName]);
  if (!data) return <LoadState error={section.loadError} onRetry={section.load} />;

  const s = data.settings;
  const list = data.cards;
  const input = (field, label, max, help) => (
    <Field label={label} help={help} error={errors[field]}>
      <input value={s[field]} maxLength={max} onChange={(e) => set(field, e.target.value)} />
    </Field>
  );
  const change = (index, patch) => section.setRows(list.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  const move = (index, step) => {
    const next = [...list];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    section.setRows(next);
  };
  const pick = (id, file) => {
    if (!file) return;
    if (!IMAGE_TYPES.includes(file.type) || file.size > 2 * 1024 * 1024) return notify('Use a JPG, PNG, WEBP or GIF image up to 2 MB', 'error');
    return setRowFiles({ ...rowFiles, [id]: file });
  };

  return (
    <form onSubmit={section.submit} noValidate>
      <fieldset className="plain" disabled={!canEdit}>
        <Card title="Content">
          <Show section={section} name="show_section" label="Show this section" />
          <div className="grid">
            {input('label', 'Small label', 40, 'Shown above the heading. It also names this tab.')}
            {input('title', 'Heading', 60)}
            {input('highlight', 'Highlighted words', 60, 'Shown in light blue after the heading.')}
            <Field wide label="Intro line">
              <textarea rows={2} value={s.description} maxLength={300} onChange={(e) => set('description', e.target.value)} />
            </Field>
          </div>
          <Show section={section} name="show_cards" label="Show the cards" />
        </Card>
        {list.map((card, index) => (
          <Card key={card.id} title={card.title || 'New card'}>
            <div className="card-head">
              <CardPhoto file={rowFiles[card.id]} path={card.image} onPick={(file) => pick(card.id, file)} />
              <label className="check">
                <input type="checkbox" checked={card.visible} onChange={(e) => change(index, { visible: e.target.checked })} />
                <span>Visible</span>
              </label>
              <RowButtons name={card.title || 'card'} index={index} count={list.length} onMove={move}
                onRemove={(at) => section.setRows(list.filter((_, i) => i !== at))} />
            </div>
            {errors[`card_image_${index}`] && <p className="form-error" role="alert">{errors[`card_image_${index}`]}</p>}
            <div className="grid">
              <Field label="Name" error={errors[`card_${index}`]}>
                <input value={card.title} maxLength={60} onChange={(e) => change(index, { title: e.target.value })} />
              </Field>
              <Field label="Icon">
                <select value={card.icon} onChange={(e) => change(index, { icon: e.target.value })}>
                  {ICONS.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
                </select>
              </Field>
              <Field wide label="Short text">
                <textarea rows={2} value={card.summary} maxLength={160} onChange={(e) => change(index, { summary: e.target.value })} />
              </Field>
              <Field wide label="Image description (alt text)">
                <input value={card.alt} maxLength={150} onChange={(e) => change(index, { alt: e.target.value })} />
              </Field>
              <Field wide label="Arrow link" help="Where the arrow goes, such as /services#civil-construction." error={errors[`card_link_${index}`]}>
                <input value={card.link} maxLength={255} onChange={(e) => change(index, { link: e.target.value })} />
              </Field>
            </div>
          </Card>
        ))}
        <button type="button" className="btn btn-outline with-icon add-row" disabled={list.length >= 6}
          onClick={() => section.setRows([...list, { id: `new-${Date.now()}`, title: '', summary: '', alt: '', icon: 'worker', link: '/services', image: null, visible: true }])}>
          <Plus size={18} /> Add card
        </button>
        {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={section.saving}>{section.saving ? 'Saving…' : 'Save changes'}</button></div>}
      </fieldset>
    </form>
  );
}
