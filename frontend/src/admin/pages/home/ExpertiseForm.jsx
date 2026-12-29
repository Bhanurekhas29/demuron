import { useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Card, Field, LoadState, RowButtons } from '../../components/Form.jsx';
import { useSection, Show, ImagePicker, CardPhoto, IMAGE_TYPES } from '../../components/HomeParts.jsx';

const ICONS = [['snowflake', 'Snowflake'], ['wrench', 'Wrench'], ['bolt', 'Lightning'], ['brick', 'Brick wall'], ['hammer', 'Hammer'], ['fan', 'Fan'], ['gear', 'Gear'], ['worker', 'Worker helmet']];
const COLORS = [['sky', 'Sky blue'], ['orange', 'Orange'], ['navy', 'Navy']];

export default function ExpertiseForm({ canEdit, notify, onName }) {
  const section = useSection({ loadPath: 'home/expertise.php', savePath: 'home/save-expertise.php', key: 'expertise', rows: 'cards', notify });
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
  const select = (index, field, options, label) => (
    <div className="control short">
      <select aria-label={`Card ${index + 1} ${label}`} value={list[index][field]} onChange={(e) => change(index, { [field]: e.target.value })}>
        {options.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select>
    </div>
  );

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
          <div className="grid">{input('alt', 'Side photo description (alt text)', 150)}</div>
          <Show section={section} name="show_photo" label="Show the side photo" />
          <ImagePicker section={section} title="Side photo" hint="A tall photo, about 1100 × 1450." />
        </Card>
        <Card title="Cards">
          <Show section={section} name="show_cards" label="Show the cards" />
          <ul className="order-list">
            {list.map((card, index) => (
              <li key={card.id} className="social-row">
                <CardPhoto file={rowFiles[card.id]} path={card.image} onPick={(file) => pick(card.id, file)} />
                <div className="control">
                  <input aria-label={`Card ${index + 1} name`} value={card.title} maxLength={40} onChange={(e) => change(index, { title: e.target.value })} />
                  <input aria-label={`Card ${index + 1} short line`} placeholder="Short line" value={card.summary} maxLength={120} onChange={(e) => change(index, { summary: e.target.value })} />
                  <input aria-label={`Card ${index + 1} image description`} placeholder="Image description (alt text)" value={card.alt} maxLength={150} onChange={(e) => change(index, { alt: e.target.value })} />
                  {(errors[`card_${index}`] || errors[`card_image_${index}`]) && (
                    <span className="form-error" role="alert">{errors[`card_${index}`] || errors[`card_image_${index}`]}</span>
                  )}
                </div>
                {select(index, 'icon', ICONS, 'icon')}
                {select(index, 'color', COLORS, 'colour')}
                <label className="check">
                  <input type="checkbox" checked={card.visible} onChange={(e) => change(index, { visible: e.target.checked })} />
                  <span>Visible</span>
                </label>
                <RowButtons name={card.title || 'card'} index={index} count={list.length} onMove={move}
                  onRemove={(at) => section.setRows(list.filter((_, i) => i !== at))} />
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-outline with-icon add-row" disabled={list.length >= 12}
            onClick={() => section.setRows([...list, { id: `new-${Date.now()}`, title: '', summary: '', alt: '', icon: 'gear', color: 'sky', image: null, visible: true }])}>
            <Plus size={18} /> Add card
          </button>
        </Card>
        {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={section.saving}>{section.saving ? 'Saving…' : 'Save changes'}</button></div>}
      </fieldset>
    </form>
  );
}
