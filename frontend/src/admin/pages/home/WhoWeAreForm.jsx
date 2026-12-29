import { useEffect } from 'react';
import { Card, Field, LoadState } from '../../components/Form.jsx';
import { useSection, Show, ImagePicker, IconRows } from '../../components/HomeParts.jsx';

const ICONS = [['team', 'Team'], ['shield', 'Shield'], ['worker', 'Worker helmet'], ['handshake', 'Handshake'], ['gear', 'Gear'], ['wrench', 'Wrench'], ['building', 'Building']];

export default function WhoWeAreForm({ canEdit, notify, onName }) {
  const section = useSection({ loadPath: 'home/about.php', savePath: 'home/save-about.php', key: 'about', rows: 'points', notify });
  const { data, set, errors } = section;
  // The tab takes its name from the saved small label
  const { savedLabel } = section;
  useEffect(() => { if (savedLabel) onName(savedLabel); }, [savedLabel, onName]);
  if (!data) return <LoadState error={section.loadError} onRetry={section.load} />;

  const s = data.settings;
  const input = (field, label, max, help) => (
    <Field label={label} help={help} error={errors[field]}>
      <input value={s[field]} maxLength={max} onChange={(e) => set(field, e.target.value)} />
    </Field>
  );

  return (
    <form onSubmit={section.submit} noValidate>
      <fieldset className="plain" disabled={!canEdit}>
        <Card title="Content">
          <Show section={section} name="show_section" label="Show this section" />
          <div className="grid">
            {input('label', 'Small label', 30, 'Shown above the heading. It also names this tab.')}
            {input('title', 'Heading', 60)}
            {input('highlight', 'Highlighted words', 60, 'Shown in light blue on the second line.')}
            <Field wide label="Description">
              <textarea rows={4} value={s.description} maxLength={600} onChange={(e) => set('description', e.target.value)} />
            </Field>
          </div>
          <div className="grid">{input('alt', 'Image description (alt text)', 150)}</div>
          <ImagePicker section={section} title="Photo" hint="A square photo, about 1250 × 1250." />
        </Card>
        <Card title="Points">
          <Show section={section} name="show_points" label="Show the points" />
          <IconRows section={section} rows="points" icons={ICONS} errorKey="point" />
        </Card>
        <Card title="Button">
          <Show section={section} name="show_button" label="Show the button" />
          <div className="grid">
            {input('button_label', 'Button text', 40)}
            {input('button_link', 'Button link', 255, 'A page such as /about-us, or a full https:// link.')}
          </div>
        </Card>
        <Card title="Round badge">
          <Show section={section} name="show_badge" label="Show the badge" />
          <div className="grid">
            <Field wide label="Badge text" help="Each line shows on its own line. The last line is orange." error={errors.badge_text}>
              <textarea rows={3} value={s.badge_text} maxLength={80} onChange={(e) => set('badge_text', e.target.value)} />
            </Field>
          </div>
        </Card>
        {canEdit && <div className="save-row"><button type="submit" className="btn" disabled={section.saving}>{section.saving ? 'Saving…' : 'Save changes'}</button></div>}
      </fieldset>
    </form>
  );
}
