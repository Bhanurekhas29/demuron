import { useEffect, useRef, useState } from 'react';
import { CalendarDays } from 'lucide-react';

const show = (iso) => (iso ? iso.split('-').reverse().join('-') : '');

// A date shown and typed as dd-mm-yyyy (never the browser's own order), with a calendar to pick from.
export default function DateField({ label, value, onChange }) {
  const picker = useRef(null);
  const [text, setText] = useState(show(value));
  useEffect(() => setText(show(value)), [value]);

  const type = (event) => {
    const next = event.target.value;
    setText(next);
    if (next === '') return onChange('');
    const match = next.match(/^(\d{2})-(\d{2})-(\d{4})$/);
    if (!match) return undefined;
    const iso = `${match[3]}-${match[2]}-${match[1]}`;
    const date = new Date(`${iso}T00:00:00Z`);
    if (!Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso)) onChange(iso);
    return undefined;
  };

  return (
    <span className="date-field">
      <input value={text} onChange={type} onBlur={() => setText(show(value))} inputMode="numeric" maxLength={10}
        placeholder={`${label} dd-mm-yyyy`} aria-label={`${label} date, dd-mm-yyyy`} />
      <button type="button" className="icon-btn" aria-label={`Pick the ${label.toLowerCase()} date`} onClick={() => picker.current.showPicker?.()}>
        <CalendarDays size={19} />
      </button>
      <input ref={picker} className="date-native" type="date" tabIndex={-1} aria-hidden="true" value={value} onChange={(e) => onChange(e.target.value)} />
    </span>
  );
}
