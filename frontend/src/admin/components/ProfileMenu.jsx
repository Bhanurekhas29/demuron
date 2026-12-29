import { useCallback, useState } from 'react';
import { ChevronIcon, ClockIcon, LockIcon, LogoutIcon } from './Icons.jsx';
import useDismiss from './useDismiss.js';

export default function ProfileMenu({ admin, timeFormat, onTimeFormat, onChangePassword, onLogout }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const initials = admin.username.slice(0, 2).toUpperCase();
  const run = (action) => () => {
    close();
    action();
  };

  return (
    <div className="menu" ref={ref}>
      <button type="button" className="profile-chip" aria-expanded={open} aria-label="Account menu" onClick={() => setOpen(!open)}>
        <span className="avatar accent">{initials}</span>
        <span className="profile-name">{admin.username}</span>
        <span className="chevron"><ChevronIcon /></span>
      </button>

      {open && (
        <div className="pop profile-pop">
          <div className="profile-head">
            <span className="avatar accent large">{initials}</span>
            <strong>{admin.username}</strong>
            <span>{admin.email}</span>
            <span className="role">{admin.role}</span>
          </div>
          <div className="pop-row">
            <ClockIcon /> Time format
            <span className="segment" role="group" aria-label="Time format">
              {['12', '24'].map((format) => (
                <button type="button" key={format} aria-pressed={timeFormat === format} onClick={() => onTimeFormat(format)}>
                  {format}h
                </button>
              ))}
            </span>
          </div>
          <button type="button" className="pop-row" onClick={run(onChangePassword)}><LockIcon /> Change password</button>
          <button type="button" className="pop-row danger" onClick={run(onLogout)}><LogoutIcon /> Log out</button>
        </div>
      )}
    </div>
  );
}
