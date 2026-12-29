import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getNotifications, markRead } from '../../services/admin.js';
import { formatDateTime } from '../../utils/dateTime.js';
import { BellIcon } from './Icons.jsx';
import useDismiss from './useDismiss.js';

const POLL_MS = 30000;
const SOUND_KEY = 'adminSound';

function chime(context) {
  if (!context || context.state !== 'running') return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = 880;
  gain.gain.setValueAtTime(0.15, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.4);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.4);
}

export default function Bell({ timeFormat, onSessionEnd, onCount, canEdit }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [data, setData] = useState({ status: 'loading', count: 0, items: [] });
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(() => localStorage.getItem(SOUND_KEY) !== 'off');
  const newest = useRef(null);
  const soundRef = useRef(sound);
  const audio = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  soundRef.current = sound;

  useEffect(() => onCount(data.count), [data.count, onCount]);

  // Browsers only allow sound after the person has interacted with the page.
  useEffect(() => {
    const unlock = () => {
      audio.current ??= new AudioContext();
      audio.current.resume();
    };
    document.addEventListener('pointerdown', unlock, { once: true });
    return () => document.removeEventListener('pointerdown', unlock);
  }, []);

  const load = useCallback(async () => {
    try {
      const next = await getNotifications();
      const latest = next.items.reduce((max, item) => Math.max(max, item.id), 0);
      if (newest.current !== null && latest > newest.current && soundRef.current) chime(audio.current);
      newest.current = Math.max(newest.current ?? 0, latest);
      setData({ status: 'done', count: next.count, items: next.items });
    } catch (err) {
      if (err.status === 401) onSessionEnd();
      else setData((current) => ({ ...current, status: 'error' }));
    }
  }, [onSessionEnd]);

  useEffect(() => {
    load();
    const timer = setInterval(load, POLL_MS);
    return () => clearInterval(timer);
  }, [load, pathname]);

  // The Enquiries page says when it has read, unread or deleted something
  useEffect(() => {
    window.addEventListener('enquiries-changed', load);
    return () => window.removeEventListener('enquiries-changed', load);
  }, [load]);

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    localStorage.setItem(SOUND_KEY, next ? 'on' : 'off');
  };

  const update = async (body) => {
    try {
      await markRead(body);
      window.dispatchEvent(new Event('enquiries-read'));
    } catch (err) {
      if (err.status === 401) onSessionEnd();
    }
    load();
  };

  const openItem = (item) => {
    close();
    update({ id: item.id });
    navigate(`/admin/enquiries?id=${item.id}`);
  };

  return (
    <div className="menu" ref={ref}>
      <button type="button" className="icon-btn" aria-label={`Notifications, ${data.count} new enquiries`}
        aria-expanded={open} title="New enquiries" onClick={() => setOpen(!open)}>
        <BellIcon />
        {data.count > 0 && <span key={data.count} className="badge">{data.count > 99 ? '99+' : data.count}</span>}
      </button>

      {open && (
        <div className="pop bell-pop">
          <div className="pop-head">
            <h2>New enquiries</h2>
            <div className="pop-actions">
              <button type="button" className="head-btn" role="switch" aria-checked={sound} onClick={toggleSound}>
                Sound {sound ? 'on' : 'off'} <span className={`switch${sound ? ' on' : ''}`} />
              </button>
              {canEdit && (
                <button type="button" className="head-btn" disabled={!data.count} onClick={() => update({ all: true })}>
                  Mark all as read
                </button>
              )}
            </div>
          </div>
          <div className="pop-list">
            {data.status === 'loading' && <p className="pop-state">Loading…</p>}
            {data.status === 'error' && <p className="pop-state">Could not load enquiries.</p>}
            {data.status === 'done' && !data.items.length && (
              <p className="pop-state">You&rsquo;re all caught up. No new enquiries.</p>
            )}
            {data.items.map((item) => (
              <button type="button" key={item.id} className="note" onClick={() => openItem(item)}>
                <span className="avatar">{item.name.slice(0, 1).toUpperCase()}</span>
                <span className="note-text">
                  <strong>{item.name}</strong>
                  <span>{item.message}</span>
                </span>
                <time>{formatDateTime(item.created_at, timeFormat)}</time>
              </button>
            ))}
          </div>
          <button type="button" className="btn view-all" onClick={() => { close(); navigate('/admin/enquiries'); }}>
            View all enquiries
          </button>
        </div>
      )}
    </div>
  );
}
