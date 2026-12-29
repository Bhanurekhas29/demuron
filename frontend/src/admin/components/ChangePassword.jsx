import { useEffect, useRef, useState } from 'react';
import { changePassword } from '../../services/auth.js';
import { passwordRules, passwordRuleErrors } from '../../utils/passwordRules.js';
import { CheckIcon, CloseIcon, EyeIcon, EyeOffIcon } from './Icons.jsx';

const EMPTY = { current_password: '', new_password: '', confirm_password: '' };
const LABELS = { current_password: 'Current password', new_password: 'New password', confirm_password: 'Confirm password' };

export default function ChangePassword({ onClose }) {
  const dialog = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [visible, setVisible] = useState({});
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  // Esc must not throw away typed passwords. Cancel and the close button always work.
  const keepOpen = !done && (loading || Object.values(values).some(Boolean));
  // Stopped at keydown: browsers force a dialog closed on a second Esc otherwise.
  const blockEscape = (event) => {
    if (event.key === 'Escape' && keepOpen) event.preventDefault();
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!values.current_password) return setError('Enter your current password');
    if (passwordRuleErrors(values.new_password).length) return setError('The new password does not meet all the rules');
    if (values.new_password !== values.confirm_password) return setError('New password and confirmation do not match');
    setError('');
    setLoading(true);
    try {
      const data = await changePassword(values);
      setDone(data.message);
    } catch (err) {
      setError(err.message);
    }
    return setLoading(false);
  };

  return (
    <dialog ref={dialog} className="modal" onClose={onClose} onKeyDown={blockEscape}
      onCancel={(e) => keepOpen && e.preventDefault()} aria-labelledby="password-title">
      <div className="modal-head">
        <h2 id="password-title">Change password</h2>
        <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}><CloseIcon /></button>
      </div>
      {done ? (
        <div className="modal-body">
          <p className="success" role="status"><CheckIcon /> {done}</p>
          <button type="button" className="btn" onClick={onClose}>Done</button>
        </div>
      ) : (
        <form className="modal-body" onSubmit={submit} noValidate>
          {Object.keys(EMPTY).map((name) => (
            <label key={name} className="password-field">
              {LABELS[name]}
              <span className="password-box">
                <input type={visible[name] ? 'text' : 'password'} value={values[name]}
                  autoComplete={name === 'current_password' ? 'current-password' : 'new-password'}
                  onChange={(e) => setValues({ ...values, [name]: e.target.value })} />
                <button type="button" className="icon-btn" aria-label={`${visible[name] ? 'Hide' : 'Show'} ${LABELS[name].toLowerCase()}`}
                  onClick={() => setVisible({ ...visible, [name]: !visible[name] })}>
                  {visible[name] ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </span>
            </label>
          ))}
          <ul className="rules">
            {passwordRules.map((rule) => (
              <li key={rule.label} className={rule.test(values.new_password) ? 'met' : ''}>
                <CheckIcon /> {rule.label}
              </li>
            ))}
          </ul>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="confirm-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn" disabled={loading}>{loading ? 'Saving…' : 'Change password'}</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
