import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Card, Field, LoadState, RowButtons } from '../../components/Form.jsx';
import { useSection, Show, ImagePicker, CardPhoto, IMAGE_TYPES } from '../../components/HomeParts.jsx';

// What differs between the sections that share this form.
const ICONS = [['handshake', 'Handshake'], ['building', 'Building'], ['team', 'Team'], ['shield', 'Shield'], ['worker', 'Worker helmet'], ['wrench', 'Wrench']];
const COLORS = [['navy', 'Navy'], ['sky', 'Sky blue'], ['orange', 'Orange']];

const PROPERTY_ICONS = [['home', 'House'], ['palace', 'Palace'], ['tower', 'Tower'], ['building', 'Building'], ['office', 'Office']];
const CAPABILITY_ICONS = [['factory', 'Factory'], ['package', 'Box'], ['warehouse', 'Warehouse'], ['ruler', 'Ruler'], ['bolt', 'Lightning'], ['sofa', 'Sofa']];

// label: has a small label. background: has a picture and buttons. button: one button. words: cards of text.
const SECTIONS = {
  cta: { max: 4, noun: 'stat', list: 'Stats card', showList: 'Show the stats card', label: true, background: true },
  work: { max: 9, noun: 'project', list: 'Projects', showList: 'Show the projects', label: true, background: true },
  clients: { max: 30, noun: 'logo', list: 'Client logos', showList: 'Show the logos', description: true },
  property: { max: 10, noun: 'property type', list: 'Property types', showList: 'Show the cards', description: true, button: true, words: { name: 80, text: 160, icons: PROPERTY_ICONS } },
  capability: { max: 12, noun: 'capability', list: 'Capabilities', showList: 'Show the items', description: true, button: true, words: { name: 80, text: 160, icons: CAPABILITY_ICONS } },
  faq: { max: 20, noun: 'question', list: 'Questions', showList: 'Show the questions', picture: true, words: { name: 160, text: 600 } },
};

export default function CardSectionForm({ name, canEdit, notify, onName }) {
  const config = SECTIONS[name];
  const section = useSection({ loadPath: `home/section.php?name=${name}`, savePath: `home/save-section.php?name=${name}`, key: 'section', rows: 'cards', notify });
  const { data, set, errors, savedLabel, rowFiles, setRowFiles } = section;
  useEffect(() => { if (savedLabel && onName) onName(savedLabel); }, [savedLabel, onName]);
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
            {config.label && input('label', 'Small label', 40, 'Shown above the heading. It also names this tab.')}
            {input('title', 'Heading', 60, name === 'cta' ? 'Its last word starts the second line.' : undefined)}
            {input('highlight', 'Highlighted words', 60, 'Shown in light blue after the heading.')}
            {(config.background || config.description) && (
              <Field wide label="Description">
                <textarea rows={3} value={s.description} maxLength={400} onChange={(e) => set('description', e.target.value)} />
              </Field>
            )}
            {name === 'cta' && input('alt', 'Background picture description (alt text)', 150)}
          </div>
          {config.button && (
            <>
              <Show section={section} name="show_button" label="Show the button" />
              <div className="grid">
                {input('button_label', 'Button text', 40)}
                {input('button_link', 'Button link', 255, 'A page such as /services, or a full https:// link.')}
              </div>
            </>
          )}
          {config.picture && <ImagePicker section={section} title="Background picture" hint="A wide picture, about 1600 × 900. It is shown faded behind the questions." />}
          {config.background && (
            <>
              <ImagePicker section={section} title="Background image" hint={name === 'cta' ? 'A wide picture, about 1700 × 725, darker on the left.' : 'A dark picture, about 1500 × 1000.'} />
              <Show section={section} name="show_button" label="Show the button" />
              <div className="grid">
                {input('button_label', 'Button text', 40)}
                {input('button_link', 'Button link', 255, 'A page such as /projects, or a full https:// link.')}
              </div>
              {name === 'cta' && (
                <>
                  <Show section={section} name="show_button2" label="Show the second button" />
                  <div className="grid">
                    {input('button2_label', 'Second button text', 40)}
                    {input('button2_link', 'Second button link', 255, 'A page such as /services, or a full https:// link.')}
                  </div>
                </>
              )}
            </>
          )}
        </Card>
        {name === 'work' ? (
          <Card title="Projects">
            <Show section={section} name="show_cards" label={config.showList} />
            <p className="help">These come from the Projects page. Tick “Show on Home page” on up to 3 projects in <Link to="/admin/pages/projects">Pages &gt; Projects</Link>.</p>
            <ul>{list.filter((card) => card.visible).map((card) => <li key={card.id}>{card.title}</li>)}</ul>
          </Card>
        ) : (
          <Card title={config.list}>
            <Show section={section} name="show_cards" label={config.showList} />
            <ul className="order-list">
              {list.map((card, index) => (
                <li key={card.id} className="social-row">
                  {name === 'clients' && <CardPhoto file={rowFiles[card.id]} path={card.image} onPick={(file) => pick(card.id, file)} />}
                  <div className="control">
                    {name === 'cta' && (
                      <input aria-label={`stat ${index + 1} number`} placeholder="Number, such as 500+" value={card.value} maxLength={12} onChange={(e) => change(index, { value: e.target.value })} />
                    )}
                    <input aria-label={`${config.noun} ${index + 1} name`} placeholder={name === 'faq' ? 'Question' : 'Name'} value={card.title} maxLength={config.words?.name ?? 80} onChange={(e) => change(index, { title: e.target.value })} />
                    {config.words && (
                      <textarea aria-label={`${config.noun} ${index + 1} text`} placeholder={name === 'faq' ? 'Answer' : 'Short line'} rows={name === 'faq' ? 4 : 2}
                        value={card.summary} maxLength={config.words.text} onChange={(e) => change(index, { summary: e.target.value })} />
                    )}
                    {config.words?.icons && (
                      <select aria-label={`${config.noun} ${index + 1} icon`} value={card.icon} onChange={(e) => change(index, { icon: e.target.value })}>
                        {config.words.icons.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
                      </select>
                    )}
                    {name === 'work' && (
                      <input aria-label={`${config.noun} ${index + 1} category`} placeholder="Category" value={card.category} maxLength={80} onChange={(e) => change(index, { category: e.target.value })} />
                    )}
                    {name === 'cta' && (
                      <>
                        <select aria-label={`stat ${index + 1} icon`} value={card.icon} onChange={(e) => change(index, { icon: e.target.value })}>
                          {ICONS.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
                        </select>
                        <select aria-label={`stat ${index + 1} icon colour`} value={card.color} onChange={(e) => change(index, { color: e.target.value })}>
                          {COLORS.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
                        </select>
                      </>
                    )}
                    {(errors[`card_${index}`] || errors[`card_image_${index}`]) && (
                      <span className="form-error" role="alert">{errors[`card_${index}`] || errors[`card_image_${index}`]}</span>
                    )}
                  </div>
                  <label className="check">
                    <input type="checkbox" checked={card.visible} onChange={(e) => change(index, { visible: e.target.checked })} />
                    <span>Visible</span>
                  </label>
                  <RowButtons name={card.title || config.noun} index={index} count={list.length} onMove={move}
                    onRemove={(at) => section.setRows(list.filter((_, i) => i !== at))} />
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn-outline with-icon add-row" disabled={list.length >= config.max}
              onClick={() => section.setRows([...list, { id: `new-${Date.now()}`, title: '', summary: '', category: '', value: '', icon: config.words?.icons?.[0][0] ?? 'handshake', color: 'navy', image: null, visible: true }])}>
              <Plus size={18} /> Add {config.noun}
            </button>
          </Card>
        )}
        {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={section.saving}>{section.saving ? 'Saving…' : 'Save changes'}</button></div>}
      </fieldset>
    </form>
  );
}
