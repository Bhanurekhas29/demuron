import { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Trash2 } from 'lucide-react';
import './forms.css';

export function PageHeader({ title, description, children }) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}

export function Card({ title, children }) {
  return (
    <section className="card">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}

// Label, control, helper text and inline error. The label wraps the control.
export function Field({ label, help, error, wide, children }) {
  return (
    <label className={`control${wide ? ' wide' : ''}${error ? ' has-error' : ''}`}>
      <span className="control-label">{label}</span>
      {children}
      {help && <span className="help">{help}</span>}
      {error && <span className="form-error" role="alert">{error}</span>}
    </label>
  );
}

export function PasswordInput(props) {
  const [visible, setVisible] = useState(false);
  return (
    <span className="password-box">
      <input {...props} type={visible ? 'text' : 'password'} />
      <button type="button" className="icon-btn" aria-label={visible ? 'Hide password' : 'Show password'}
        onClick={() => setVisible(!visible)}>
        {visible ? <EyeOff size={19} /> : <Eye size={19} />}
      </button>
    </span>
  );
}

export function LoadState({ error, onRetry }) {
  if (!error) return <p className="state">Loading…</p>;
  return (
    <div className="state">
      <p className="form-error">{error}</p>
      <button type="button" className="btn btn-outline" onClick={onRetry}>Try again</button>
    </div>
  );
}

// Move up, move down and remove, for one row of an ordered list.
export function RowButtons({ name, index, count, onMove, onRemove }) {
  return (
    <span className="order-buttons">
      <button type="button" className="order-btn" aria-label={`Move ${name} up`} disabled={index === 0} onClick={() => onMove(index, -1)}><ArrowUp size={18} /></button>
      <button type="button" className="order-btn" aria-label={`Move ${name} down`} disabled={index === count - 1} onClick={() => onMove(index, 1)}><ArrowDown size={18} /></button>
      <button type="button" className="order-btn remove" aria-label={`Remove ${name}`} onClick={() => onRemove(index)}><Trash2 size={18} /></button>
    </span>
  );
}
