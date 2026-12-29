import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, Field, LoadState, RowButtons } from '../components/Form.jsx';
import { useSection, Show, ImagePicker, CardPhoto, IMAGE_TYPES } from '../components/HomeParts.jsx';
import { ICONS } from '../../components/sectionIcons.js';

// Each entry: [type, name, label, max length or help text]
const ABOUT = {
  hero: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['area', 'title', 'Heading', 120, 'Each line here is a line on the page.'], ['text', 'highlight', 'Highlighted line', 80],
    ['area', 'description', 'Description', 400], ['text', 'alt', 'Background image description (alt text)', 150], ['image', 'image', 'Background image', 'A wide picture, about 1860 × 840, darker on the left.']],
  who: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['area', 'title', 'Heading', 120, 'Each line here is a line on the page.'],
    ['area', 'body', 'Text', 3000, 'Leave an empty line between paragraphs.'], ['show', 'show_closing', 'Show the closing paragraph'], ['area', 'closing', 'Closing paragraph', 600],
    ['show', 'show_images', 'Show the photos'], ['image', 'image', 'Large photo', 'A wide photo, about 1200 × 900.'], ['photo', 'image2', 'Front photo (tall, about 900 × 1200)'],
    ['text', 'alt', 'Large photo description (alt text)', 150], ['text', 'alt2', 'Front photo description (alt text)', 150]],
  purpose: [['show', 'show_section', 'Show this section'], ['text', 'heading', 'Heading above both', 80], ['show', 'show_vision', 'Show the vision'], ['text', 'vision_title', 'Vision heading', 40], ['area', 'vision_text', 'Vision text', 900],
    ['show', 'show_mission', 'Show the mission'], ['text', 'mission_title', 'Mission heading', 40], ['area', 'mission_text', 'Mission text', 900]],
  values: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 120], ['area', 'description', 'Description', 400], ['show', 'show_cards', 'Show the cards']],
  process: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 120], ['area', 'description', 'Intro line', 400], ['show', 'show_cards', 'Show the steps']],
  commitment: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 120], ['image', 'image', 'Background image', 'A wide picture, about 1700 × 725. It is shaded navy on the page.'], ['show', 'show_cards', 'Show the cards']],
  faq: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 120],
    ['image', 'image', 'Background picture', 'A wide picture, about 1600 × 900. It is shown behind the questions.'], ['show', 'show_cards', 'Show the questions']],
  connect: [['show', 'show_section', 'Show this section'], ['text', 'title', 'Heading', 120], ['text', 'description', 'Line under the heading', 400],
    ['image', 'image', 'Background image', 'A wide picture, about 2100 × 725.'], ['show', 'show_button', 'Show the button'], ['text', 'button_label', 'Button text', 40], ['text', 'button_link', 'Button link', 255],
    ['show', 'show_button2', 'Show the second button'], ['text', 'button2_label', 'Second button text', 40], ['text', 'button2_link', 'Second button link', 255]],
};
const SERVICES = {
  hero: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['area', 'title', 'Heading', 120, 'Each line here is a line on the page. An & at the start of a line is shown in light blue.'],
    ['area', 'description', 'Description', 400], ['text', 'alt', 'Background image description (alt text)', 150], ['image', 'image', 'Background image', 'A wide picture, about 1860 × 840, darker on the left.'],
    ['show', 'show_button', 'Show the button'], ['text', 'button_label', 'Button text', 40], ['text', 'button_link', 'Button link', 255]],
  core: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 120], ['area', 'description', 'Description', 400], ['show', 'show_cards', 'Show the services']],
  capabilities: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 120], ['area', 'description', 'Description', 400],
    ['image', 'image', 'Background image', 'A wide picture, about 1700 × 725. It is shaded navy on the page.'], ['show', 'show_cards', 'Show the cards']],
  properties: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 80], ['text', 'highlight', 'Highlighted words', 40], ['area', 'description', 'Description', 400], ['show', 'show_cards', 'Show the cards']],
  process: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 80], ['text', 'highlight', 'Highlighted words', 40], ['show', 'show_cards', 'Show the steps']],
  featured: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 80], ['text', 'highlight', 'Highlighted words', 40], ['area', 'description', 'Description', 400], ['show', 'show_cards', 'Show the projects']],
  faq: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 80], ['text', 'highlight', 'Highlighted words', 40], ['area', 'description', 'Line under the heading', 400],
    ['image', 'image', 'Background picture', 'A wide picture, about 1600 × 900. It is shown behind the questions.'], ['show', 'show_cards', 'Show the questions']],
  promise: [['show', 'show_section', 'Show this section'], ['text', 'title', 'Heading', 120], ['area', 'description', 'Text', 400], ['image', 'image', 'Background image', 'A wide picture. It is shaded navy on the page.']],
  connect: ABOUT.connect,
};
const GROUP = [['show', 'show_section', 'Show this section'], ['text', 'title', 'Heading', 120], ['area', 'description', 'Description', 400], ['show', 'show_cards', 'Show the projects']];
const PROJECTS = {
  hero: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['area', 'title', 'Heading', 120, 'Each line here is a line on the page.'], ['text', 'highlight', 'Highlighted words', 40],
    ['area', 'description', 'Description', 400], ['text', 'alt', 'Background image description (alt text)', 150], ['image', 'image', 'Background image', 'A wide picture, about 2100 × 725, darker on the left.'],
    ['text', 'tab1', 'First tab name', 40], ['text', 'tab2', 'Second tab name', 40], ['text', 'tab3', 'Third tab name', 40], ['text', 'tab4', 'Facilities tab name (shown second)', 40]],
  residential: GROUP, facilities: GROUP, civil: GROUP, interior: GROUP,
  faq: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 120],
    ['image', 'image', 'Background picture', 'A wide picture, about 1600 × 900. It is shown behind the questions.'], ['show', 'show_cards', 'Show the questions']],
  connect: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading, first line', 40], ['text', 'highlight', 'Highlighted word', 40], ['text', 'title_end', 'Words after it', 40],
    ['area', 'description', 'Description', 400], ['image', 'image', 'Background image', 'A wide picture, about 1400 × 480. It is shaded dark navy on the page.'],
    ['show', 'show_button', 'Show the button'], ['text', 'button_label', 'Button text', 40], ['text', 'button_link', 'Button link', 255],
    ['show', 'show_button2', 'Show the second button'], ['text', 'button2_label', 'Second button text', 40], ['text', 'button2_link', 'Second button link', 255]],
};
const CONTACT = {
  hero: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading, first line', 40], ['text', 'highlight', 'Highlighted line', 40], ['text', 'title_end', 'Last line', 40],
    ['area', 'description', 'Description', 400], ['text', 'alt', 'Background image description (alt text)', 150], ['image', 'image', 'Background image', 'A wide picture, about 2170 × 725, darker on the left.'],
    ['show', 'show_button', 'Show the enquiry button'], ['text', 'button_label', 'Enquiry button text', 40], ['show', 'show_call', 'Show the call button'], ['text', 'call_label', 'Call button text (the number comes from the Footer)', 40]],
  form: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['area', 'title', 'Heading', 120, 'Each line here is a line on the page.'], ['text', 'highlight', 'Highlighted word', 40], ['area', 'description', 'Description', 400],
    ['show', 'show_phone', 'Show the phone number card'], ['show', 'show_email', 'Show the email card'], ['show', 'show_address', 'Show the address card'],
    ['text', 'form_title', 'Form heading', 80], ['text', 'form_text', 'Line under the form heading', 200],
    ['text', 'name_label', 'Name label', 40], ['text', 'name_hint', 'Name hint text', 60],
    ['text', 'company_label', 'Company label', 40], ['text', 'company_hint', 'Company hint text', 60],
    ['text', 'email_label', 'Email label', 40], ['text', 'email_hint', 'Email hint text', 60],
    ['text', 'phone_label', 'Phone label', 40], ['text', 'phone_hint', 'Phone hint text', 60],
    ['text', 'service_label', 'Service label', 40], ['text', 'service_hint', 'Service hint text', 60],
    ['text', 'location_label', 'Location label', 40], ['text', 'location_hint', 'Location hint text', 60],
    ['text', 'message_label', 'Message label', 40], ['text', 'message_hint', 'Message hint text', 60],
    ['text', 'button_label', 'Button text', 40], ['text', 'success_message', 'Message after sending', 200], ['text', 'failure_message', 'Message if sending fails', 200], ['text', 'privacy_note', 'Line under the button', 200],
    ['text', 'hours_label', 'Office hours heading', 40], ['area', 'hours', 'Office hours (the card is hidden while empty)', 200]],
  location: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading', 120], ['text', 'highlight', 'Highlighted word', 40], ['text', 'description', 'Description', 400],
    ['show', 'show_map', 'Show the map'], ['text', 'map_query', 'Place shown on the map', 200], ['text', 'map_title', 'Map description', 150]],
  steps: [['show', 'show_section', 'Show this section'], ['text', 'title', 'Heading', 80], ['text', 'highlight', 'Highlighted words', 40], ['show', 'show_cards', 'Show the steps']],
  faq: [['show', 'show_section', 'Show this section'], ['text', 'title', 'Heading', 80], ['text', 'highlight', 'Highlighted words', 40],
    ['image', 'image', 'Background picture', 'A wide picture, about 1600 × 900. It is shown behind the questions.'], ['show', 'show_cards', 'Show the questions']],
  connect: [['show', 'show_section', 'Show this section'], ['text', 'label', 'Small label', 40], ['text', 'title', 'Heading, first line', 120], ['text', 'highlight', 'Highlighted word', 40], ['text', 'title_end', 'Words after it', 40],
    ['area', 'description', 'Description', 400], ['image', 'image', 'Background image', 'A wide picture, about 2100 × 750, darker on the left.'],
    ['show', 'show_button', 'Show the button'], ['text', 'button_label', 'Button text', 40], ['text', 'button_link', 'Button link', 255], ['text', 'alt', 'Background image description (alt text)', 150]],
};
const FORMS = { 'about-us': ABOUT, services: SERVICES, projects: PROJECTS, 'contact-us': CONTACT };
const project = (text, rows) => ({ noun: 'project', text, rows, photo: true, max: 40, home: true });
// What the cards of a section hold
const CARDS = {
  values: { noun: 'card', text: 'Short text', colour: true },
  steps: { noun: 'step', text: 'Short text', plain: true, max: 6 },
  faq: { noun: 'question', text: 'Answer', rows: 4, plain: true, max: 12, titleMax: 160 },
  properties: { noun: 'card', text: 'Short text', photo: true, plain: true, alt: true },
  featured: { noun: 'project', text: 'Short text', photo: true, plain: true, alt: true, button: true, max: 6 },
  process: { noun: 'step', text: 'Short text' },
  commitment: { noun: 'card', text: 'Short text' },
  core: { noun: 'service', text: 'Points (one on each line)', photo: true, rows: 7, intro: true, alt: true, button: true },
  capabilities: { noun: 'card', text: 'Short description', photo: true, alt: true },
  form: { noun: 'service option', plain: true, max: 12 },
  residential: project('Category'),
  facilities: project('Category'),
  civil: { ...project('Scope on the first line, client on the second'), intro: true },
  interior: project(),
};

export default function PageSectionForm({ page, name, canEdit, notify }) {
  const query = `?page=${page}&name=${name}`;
  const section = useSection({ loadPath: `pages/section.php${query}`, savePath: `pages/save-section.php${query}`, key: 'section', rows: 'cards', notify });
  const { data, set, errors, rowFiles, setRowFiles } = section;
  if (!data) return <LoadState error={section.loadError} onRetry={section.load} />;

  const s = data.settings;
  const list = data.cards;
  const card_ = CARDS[name];
  const noun = card_?.noun;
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

  const control = ([type, field, label, extra, help]) => {
    if (type === 'show') return <Show key={field} section={section} name={field} label={label} />;
    if (type === 'image') return <ImagePicker key={field} section={section} title={label} hint={extra} />;
    if (type === 'photo') {
      return (
        <div key={field}>
          <strong>{label}</strong>
          <CardPhoto file={rowFiles[field]} path={s[field]} onPick={(file) => pick(field, file)} />
          {errors[field] && <p className="form-error" role="alert">{errors[field]}</p>}
        </div>
      );
    }
    return (
      <Field key={field} wide label={label} help={help} error={errors[field]}>
        {type === 'area'
          ? <textarea rows={field === 'body' ? 10 : 3} value={s[field]} maxLength={extra} onChange={(e) => set(field, e.target.value)} />
          : <input value={s[field]} maxLength={extra} onChange={(e) => set(field, e.target.value)} />}
      </Field>
    );
  };

  return (
    <form onSubmit={section.submit} noValidate>
      <fieldset className="plain" disabled={!canEdit}>
        {page === 'contact-us' && name === 'form' && <p className="help">The phone number, email and address come from <Link to="/admin/pages/footer">the Footer</Link>, so you only change them once.</p>}
        <Card title="Content">
          <div className="grid">
            {FORMS[page][name].map((entry) => (entry[0] === 'text' || entry[0] === 'area' ? control(entry) : <div key={entry[1]} className="wide-row">{control(entry)}</div>))}
          </div>
        </Card>
        {noun && list.map((card, index) => (
          <Card key={card.id} title={card.title || `New ${noun}`}>
            <div className="card-head">
              <label className="check">
                <input type="checkbox" checked={card.visible} onChange={(e) => change(index, { visible: e.target.checked })} />
                <span>Visible</span>
              </label>
              {card_.home && (
                <label className="check">
                  <input type="checkbox" checked={Boolean(card.featured)} onChange={(e) => change(index, { featured: e.target.checked })} />
                  <span>Show on Home page</span>
                </label>
              )}
              <RowButtons name={card.title || noun} index={index} count={list.length} onMove={move}
                onRemove={(at) => section.setRows(list.filter((_, i) => i !== at))} />
            </div>
            {card_.photo && (
              <>
                <CardPhoto file={rowFiles[card.id]} path={card.image} onPick={(file) => pick(card.id, file)} />
                {errors[`card_image_${index}`] && <p className="form-error" role="alert">{errors[`card_image_${index}`]}</p>}
              </>
            )}
            <div className="grid">
              <Field label={name === 'faq' ? 'Question' : 'Name'} error={errors[`card_${index}`]}>
                <input value={card.title} maxLength={card_.titleMax ?? 80} onChange={(e) => change(index, { title: e.target.value })} />
              </Field>
              {!card_.plain && card_.max !== 40 && (
              <Field label="Icon">
                <select value={card.icon} onChange={(e) => change(index, { icon: e.target.value })}>
                  {Object.entries(ICONS).map(([key, [, text]]) => <option key={key} value={key}>{text}</option>)}
                </select>
              </Field>
              )}
              {card_.colour && (
                <Field label="Colour">
                  <select value={card.color} onChange={(e) => change(index, { color: e.target.value })}>
                    <option value="navy">Navy</option>
                    <option value="teal">Teal</option>
                  </select>
                </Field>
              )}
              {(card_.home || card_.alt) && (
                <Field wide label="Image description (alt text)">
                  <input value={card.alt ?? ''} maxLength={150} onChange={(e) => change(index, { alt: e.target.value })} />
                </Field>
              )}
              {card_.intro && (
                <Field wide label={card_.home ? 'Description' : 'Introduction'}>
                  <textarea rows={3} value={card.intro ?? ''} maxLength={300} onChange={(e) => change(index, { intro: e.target.value })} />
                </Field>
              )}
              {card_.text && (
                <Field wide label={card_.text}>
                  <textarea rows={card_.rows ?? 2} value={card.summary} maxLength={1200} onChange={(e) => change(index, { summary: e.target.value })} />
                </Field>
              )}
              {card_.button && (
                <>
                  <Field label="Button text" help="Leave empty for no button.">
                    <input value={card.button_label ?? ''} maxLength={40} onChange={(e) => change(index, { button_label: e.target.value })} />
                  </Field>
                  <Field label="Button link">
                    <input value={card.button_link ?? ''} maxLength={255} onChange={(e) => change(index, { button_link: e.target.value })} />
                  </Field>
                </>
              )}
            </div>
          </Card>
        ))}
        {noun && (
          <button type="button" className="btn btn-outline with-icon add-row" disabled={list.length >= (card_.max ?? 8)}
            onClick={() => section.setRows([...list, { id: `new-${Date.now()}`, title: '', summary: '', icon: 'building', color: 'navy', image: null, anchor: '', featured: false, visible: true }])}>
            <Plus size={18} /> Add {noun}
          </button>
        )}
        {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={section.saving}>{section.saving ? 'Saving…' : 'Save changes'}</button></div>}
      </fieldset>
    </form>
  );
}
