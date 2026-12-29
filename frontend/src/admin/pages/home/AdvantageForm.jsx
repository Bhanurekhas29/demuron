import { useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Card, Field, LoadState, RowButtons } from '../../components/Form.jsx';
import { useSection, Show, ImagePicker } from '../../components/HomeParts.jsx';

const ICONS = [['team', 'Team'], ['shield', 'Shield'], ['handshake', 'Handshake'], ['puzzle', 'Puzzle'], ['wrench', 'Wrench'], ['building', 'Building'], ['worker', 'Worker helmet'], ['gear', 'Gear']];
const COLORS = [['navy', 'Navy'], ['sky', 'Sky blue'], ['orange', 'Orange']];

export default function AdvantageForm({ canEdit, notify, onName }) {
  const section = useSection({ loadPath: 'home/advantage.php', savePath: 'home/save-advantage.php', key: 'advantage', rows: 'cards', notify });
  const { data, set, errors, savedLabel } = section;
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
  const options = (items) => items.map(([key, name]) => <option key={key} value={key}>{name}</option>);

  return (
    <form onSubmit={section.submit} noValidate>
      <fieldset className="plain" disabled={!canEdit}>
        <Card title="Content">
          <Show section={section} name="show_section" label="Show this section" />
          <div className="grid">
            {input('label', 'Small label', 40, 'Shown above the heading. It also names this tab.')}
            {input('title', 'Heading', 60)}
            {input('highlight', 'Highlighted words', 60, 'Shown in light blue on the second line.')}
            <Field wide label="Description">
              <textarea rows={3} value={s.description} maxLength={400} onChange={(e) => set('description', e.target.value)} />
            </Field>
          </div>
          <ImagePicker section={section} title="Background image" hint="A wide, light picture, about 1800 × 875." />
          <Show section={section} name="show_button" label="Show the button" />
          <div className="grid">
            {input('button_label', 'Button text', 40)}
            {input('button_link', 'Button link', 255, 'A page such as /about-us, or a full https:// link.')}
          </div>
          <Show section={section} name="show_cards" label="Show the cards" />
        </Card>
        {list.map((card, index) => (
          <Card key={card.id} title={card.title || 'New card'}>
            <div className="card-head">
              <label className="check">
                <input type="checkbox" checked={card.visible} onChange={(e) => change(index, { visible: e.target.checked })} />
                <span>Visible</span>
              </label>
              <RowButtons name={card.title || 'card'} index={index} count={list.length} onMove={move}
                onRemove={(at) => section.setRows(list.filter((_, i) => i !== at))} />
            </div>
            <div className="grid">
              <Field label="Name" error={errors[`card_${index}`]}>
                <input value={card.title} maxLength={60} onChange={(e) => change(index, { title: e.target.value })} />
              </Field>
              <Field label="Icon">
                <select value={card.icon} onChange={(e) => change(index, { icon: e.target.value })}>{options(ICONS)}</select>
              </Field>
              <Field label="Icon circle colour">
                <select value={card.color} onChange={(e) => change(index, { color: e.target.value })}>{options(COLORS)}</select>
              </Field>
              <Field wide label="Short text">
                <textarea rows={2} value={card.summary} maxLength={160} onChange={(e) => change(index, { summary: e.target.value })} />
              </Field>
            </div>
          </Card>
        ))}
        <button type="button" className="btn btn-outline with-icon add-row" disabled={list.length >= 8}
          onClick={() => section.setRows([...list, { id: `new-${Date.now()}`, title: '', summary: '', icon: 'team', color: 'navy', visible: true }])}>
          <Plus size={18} /> Add card
        </button>
        {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={section.saving}>{section.saving ? 'Saving…' : 'Save changes'}</button></div>}
      </fieldset>
    </form>
  );
}
