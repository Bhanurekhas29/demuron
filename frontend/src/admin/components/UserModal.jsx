import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { checkUser, saveUser } from '../../services/access.js';
import { passwordRules, passwordRuleErrors } from '../../utils/passwordRules.js';
import { menu, ACTIONS } from '../config/menu.js';
import { Field, PasswordInput } from './Form.jsx';

const pages = menu.filter((entry) => entry.group !== 'access');

// The same rules are checked again by the server
const USERNAME = /^[A-Za-z0-9._-]{3,60}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;
const USERNAME_HELP = '3 or more letters, numbers, dots, dashes or underscores';

// Asks the server, shortly after typing stops, whether a username or email is already used
function useAvailability(field, value, valid, id) {
  const [answer, setAnswer] = useState({ value: '', free: true });
  useEffect(() => {
    if (!valid) return undefined;
    let current = true;
    const timer = setTimeout(() => {
      // A failed check is silent: saving checks again
      checkUser(field, value, id).then((data) => current && setAnswer({ value, free: data.available })).catch(() => {});
    }, 400);
    return () => { current = false; clearTimeout(timer); };
  }, [field, value, valid, id]);
  if (!valid || answer.value !== value) return '';
  return answer.free ? 'free' : 'taken';
}

export default function UserModal({ user, isSelf, onClose, onSaved, notify }) {
  const dialog = useRef(null);
  const [values, setValues] = useState({
    full_name: user?.full_name ?? '', username: user?.username ?? '', email: user?.email ?? '',
    mobile: user?.mobile ?? '', password: '', confirm_password: '',
    status: user?.status ?? 'active', role: user?.role ?? 'Custom',
  });
  const [permissions, setPermissions] = useState(user?.permissions ?? {});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  const username = values.username.trim();
  const email = values.email.trim();
  const usernameState = useAvailability('username', username, USERNAME.test(username), user?.id ?? 0);
  const emailState = useAvailability('email', email, EMAIL.test(email), user?.id ?? 0);
  const free = (text) => <span className="available" role="status">✓ {text}</span>;

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  const set = (name) => (event) => {
    let { value } = event.target;
    // The mobile field takes digits and the usual separators only, typed or pasted
    if (name === 'mobile') value = value.replace(/[^\d +-]/g, '');
    if (name === 'username' || name === 'email') value = value.replace(/\s/g, '');
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
    setDirty(true);
  };

  // Ticking Add, Edit or Delete ticks View. Removing View removes the rest.
  const toggle = (key, action) => (event) => {
    const on = event.target.checked;
    let row = { ...permissions[key], [action]: on };
    if (action === 'view' && !on) row = {};
    else if (on) row.view = true;
    setPermissions({ ...permissions, [key]: row });
    setDirty(true);
  };

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!values.full_name.trim()) next.full_name = 'Enter the full name';
    if (!USERNAME.test(username)) next.username = username ? USERNAME_HELP : 'Enter a username';
    else if (usernameState === 'taken') next.username = 'This username is already used';
    if (!EMAIL.test(email)) next.email = 'Enter a valid email address';
    else if (emailState === 'taken') next.email = 'This email is already used';
    const digits = values.mobile.replace(/\D/g, '').length;
    if (values.mobile.trim() && (!/^\+?[\d -]+$/.test(values.mobile.trim()) || digits < 10 || digits > 15)) {
      next.mobile = 'Use 10 to 15 digits, for example +971 50 123 4567';
    }
    if (!user || values.password || values.confirm_password) {
      if (passwordRuleErrors(values.password).length) next.password = 'The password does not meet all the rules';
      if (values.password !== values.confirm_password) next.confirm_password = 'Passwords do not match';
    }
    setErrors(next);
    if (Object.keys(next).length) return;

    setSaving(true);
    try {
      const data = await saveUser({ ...values, id: user?.id ?? 0, permissions });
      notify(data.message);
      onSaved();
    } catch (err) {
      setErrors(err.errors ?? {});
      notify(err.message, 'error');
      setSaving(false);
    }
  };

  // Esc must not throw away typed values. Cancel and the close button always work.
  const blockEscape = (event) => event.key === 'Escape' && (dirty || saving) && event.preventDefault();
  const title = user ? 'Edit user' : 'Add user';

  return (
    <dialog ref={dialog} className="modal user-modal" onClose={onClose} onKeyDown={blockEscape}
      onCancel={(e) => (dirty || saving) && e.preventDefault()} aria-labelledby="user-title">
      <form onSubmit={submit} noValidate>
        <div className="modal-head">
          <h2 id="user-title">{title.toUpperCase()}</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="user-body">
          <div className="grid">
            <Field label="Full name *" error={errors.full_name}><input value={values.full_name} onChange={set('full_name')} maxLength={100} /></Field>
            <Field label="Username *" error={errors.username || (usernameState === 'taken' ? 'This username is already used' : '')}
              help={usernameState === 'free' ? free('Username is available') : USERNAME_HELP}><input value={values.username} onChange={set('username')} maxLength={60} autoCapitalize="none" autoComplete="off" /></Field>
            <Field label="Email *" error={errors.email || (emailState === 'taken' ? 'This email is already used' : '')}
              help={emailState === 'free' ? free('Email is available') : undefined}><input type="email" value={values.email} onChange={set('email')} maxLength={190} autoComplete="off" /></Field>
            <Field label="Mobile number" error={errors.mobile}><input type="tel" inputMode="tel" value={values.mobile} onChange={set('mobile')} maxLength={20} placeholder="+971 50 123 4567" /></Field>
            <Field label={user ? 'New password' : 'Password *'} help={user ? 'Leave blank to keep the current password.' : undefined} error={errors.password}>
              <PasswordInput value={values.password} onChange={set('password')} autoComplete="new-password" />
            </Field>
            <Field label={user ? 'Confirm new password' : 'Confirm password *'} error={errors.confirm_password}>
              <PasswordInput value={values.confirm_password} onChange={set('confirm_password')} autoComplete="new-password" />
            </Field>
            <Field label="Status *">
              <select value={values.status} onChange={set('status')} disabled={isSelf}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </Field>
            <Field label="Access *" help="A Super Admin can do everything.">
              <select value={values.role} onChange={set('role')}>
                <option value="Custom">Custom page access</option>
                <option value="Super Admin">Super Admin</option>
              </select>
            </Field>
          </div>
          <ul className="rules inline">
            {passwordRules.map((rule) => (
              <li key={rule.label} className={rule.test(values.password) ? 'met' : ''}><Check size={15} /> {rule.label}</li>
            ))}
          </ul>

          {values.role === 'Custom' && (
            <>
              <h3>Page access</h3>
              <p className="help">Tick what this person can do on each page. Pages left empty are hidden from them.</p>
              <table className="perm">
                <thead><tr><th>Page</th>{ACTIONS.map((action) => <th key={action}>{action}</th>)}</tr></thead>
                <tbody>
                  {pages.map((entry) => (
                    <tr key={entry.key}>
                      <th scope="row">{entry.label}</th>
                      {ACTIONS.map((action) => (
                        <td key={action}>
                          {entry.actions.includes(action) ? (
                            <label className="tick">
                              <input type="checkbox" aria-label={`${action} ${entry.label}`}
                                checked={entry.key === 'dashboard' || Boolean(permissions[entry.key]?.[action])}
                                disabled={entry.key === 'dashboard'} onChange={toggle(entry.key, action)} />
                            </label>
                          ) : '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
        <div className="modal-foot">
          <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn" disabled={saving}>{saving ? 'Saving…' : user ? 'Save' : 'Add user'}</button>
        </div>
      </form>
    </dialog>
  );
}
