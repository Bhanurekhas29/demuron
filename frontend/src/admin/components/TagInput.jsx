import { useState } from 'react';
import { X } from 'lucide-react';

// Keywords as chips, stored as comma-separated text. Enter or a comma adds one.
export default function TagInput({ label, value, onChange }) {
  const [draft, setDraft] = useState('');
  const tags = value ? value.split(',').map((tag) => tag.trim()).filter(Boolean) : [];

  const add = () => {
    const next = draft.split(',').map((tag) => tag.trim()).filter((tag) => tag && !tags.includes(tag));
    const joined = [...tags, ...next].join(', ');
    if (next.length && joined.length <= 500) onChange(joined);
    setDraft('');
  };

  return (
    <div className="control wide">
      <span className="control-label">{label}</span>
      <div className="tags">
        {tags.map((tag) => (
          <span key={tag} className="chip">
            {tag}
            <button type="button" aria-label={`Remove ${tag}`} onClick={() => onChange(tags.filter((t) => t !== tag).join(', '))}>
              <X size={14} />
            </button>
          </span>
        ))}
        <input aria-label={label} value={draft} placeholder="Type and press Enter"
          onChange={(e) => setDraft(e.target.value)} onBlur={add}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              add();
            }
          }} />
      </div>
    </div>
  );
}
