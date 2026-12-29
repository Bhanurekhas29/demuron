// Labelled input with a leading icon, inline error and optional trailing control.
export default function Field({ id, label, icon, error, children, ...inputProps }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`field-box${error ? ' has-error' : ''}`}>
        <span className="field-icon">{icon}</span>
        <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...inputProps} />
        {children}
      </div>
      {error && <p id={`${id}-error`} className="form-error field-error">{error}</p>}
    </div>
  );
}
