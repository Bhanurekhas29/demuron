import { Card, Field, LoadState } from '../../components/Form.jsx';
import { useSection, Show, ImagePicker, IconRows } from '../../components/HomeParts.jsx';

const ICONS = [['gear', 'Gear'], ['worker', 'Worker helmet'], ['wrench', 'Wrench'], ['building', 'Building']];

// Everything in the hero: banner, both buttons, corner text and bottom strip.
export default function HeroForm({ canEdit, notify }) {
  const section = useSection({ loadPath: 'home/index.php', savePath: 'home/save-hero.php', key: 'hero', rows: 'strip', notify });
  const { data, set, errors } = section;
  if (!data) return <LoadState error={section.loadError} onRetry={section.load} />;

  const s = data.settings;
  const input = (name, label, max, help) => (
    <Field label={label} help={help} error={errors[name]}>
      <input value={s[name]} maxLength={max} onChange={(e) => set(name, e.target.value)} />
    </Field>
  );

  return (
    <form onSubmit={section.submit} noValidate>
      <fieldset className="plain" disabled={!canEdit}>
        <Card title="Banner">
          <Show section={section} name="show_hero" label="Show the hero section" />
          <div className="grid">
            {input('eyebrow', 'Line above the heading', 80)}
            {input('alt', 'Image description (alt text)', 150, 'Describes the photo for search engines and screen readers.')}
            {input('title_one', 'Heading line 1', 60)}
            {input('highlight_one', 'Highlighted words 1', 60, 'Shown in light blue.')}
            {input('title_two', 'Heading line 2', 60)}
            {input('highlight_two', 'Highlighted words 2', 60)}
            <Field wide label="Description">
              <textarea rows={3} value={s.description} maxLength={400} onChange={(e) => set('description', e.target.value)} />
            </Field>
          </div>
          <ImagePicker section={section} title="Background image" hint="A wide photo, about 2000 × 750." />
          <Show section={section} name="show_corner" label="Show the corner text" />
          <div className="grid">
            <Field wide label="Corner text" help="Each line shows on its own line on large screens.">
              <textarea rows={4} value={s.corner_text} maxLength={150} onChange={(e) => set('corner_text', e.target.value)} />
            </Field>
          </div>
        </Card>

        {['one', 'two'].map((n, index) => (
          <Card key={n} title={index === 0 ? 'First button' : 'Second button'}>
            <Show section={section} name={`show_button_${n}`} label="Show this button" />
            <div className="grid">
              {input(`button_${n}_label`, 'Button text', 40)}
              {input(`button_${n}_link`, 'Button link', 255, 'A page such as /services, or a full https:// link.')}
            </div>
          </Card>
        ))}

        <Card title="Bottom strip">
          <Show section={section} name="show_strip" label="Show the strip" />
          <IconRows section={section} rows="strip" icons={ICONS} errorKey="strip" />
        </Card>
        {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={section.saving}>{section.saving ? 'Saving…' : 'Save changes'}</button></div>}
      </fieldset>
    </form>
  );
}
