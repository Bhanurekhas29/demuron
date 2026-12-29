import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, ChevronRight, Copy, Mail, Phone, Send, X } from 'lucide-react';
import { apiRequest } from '../services/api.js';
import './floating-buttons.css';

const onPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3 1 2.6 1.1 2.8.1.2 1.9 2.9 4.6 4.1 1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function copyText(text) {
  if (navigator.clipboard) return navigator.clipboard.writeText(text);
  // Older browsers and plain http addresses
  const box = document.createElement('textarea');
  box.value = text;
  document.body.append(box);
  box.select();
  const done = document.execCommand('copy');
  box.remove();
  return done ? Promise.resolve() : Promise.reject(new Error('copy failed'));
}

export default function FloatingButtons() {
  const [data, setData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [menu, setMenu] = useState(null);
  const { pathname } = useLocation();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const box = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    apiRequest('public/floating.php').then((result) => setData(result.floating)).catch(() => setData(null));
  }, []);
  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => {
      setCopied(false);
      setMenu(null);
    }, 1600);
    return () => clearTimeout(timer);
  }, [copied]);
  // The email options close on another page, on Escape and on a click elsewhere
  useEffect(() => setMenu(null), [pathname]);
  useEffect(() => {
    if (!menu) return undefined;
    const key = (event) => {
      if (event.key !== 'Escape') return;
      setMenu(null);
      box.current.querySelector('.email').focus();
    };
    const outside = (event) => {
      if (!box.current.contains(event.target)) setMenu(null);
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
    };
  }, [menu]);
  // Turning the phone puts the buttons back, so they can never be left off screen
  useEffect(() => {
    const reset = () => setOffset({ x: 0, y: 0 });
    window.addEventListener('orientationchange', reset);
    return () => window.removeEventListener('orientationchange', reset);
  }, []);

  if (!data || !(data.show_whatsapp || data.show_call || data.show_email)) return null;

  // Phones and tablets: drag with a finger; a tap still opens the link
  const start = (event) => {
    moved.current = false;
    if (window.innerWidth >= 1024 || event.target.closest('.floating-menu')) return;
    const rect = box.current.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    drag.current = {
      x: event.clientX, y: event.clientY, from: offset,
      minX: offset.x - rect.left, maxX: offset.x + width - rect.right,
      minY: offset.y - rect.top, maxY: offset.y + window.innerHeight - rect.bottom,
    };
  };
  const move = (event) => {
    const d = drag.current;
    if (!d) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (!moved.current) {
      if (Math.hypot(dx, dy) < 8) return;
      moved.current = true;
      setMenu(null);
      box.current.setPointerCapture(event.pointerId);
    }
    const within = (value, min, max) => Math.min(max, Math.max(min, value));
    setOffset({ x: within(d.from.x + dx, d.minX, d.maxX), y: within(d.from.y + dy, d.minY, d.maxY) });
  };
  const stop = () => { drag.current = null; };
  const afterDrag = (event) => {
    if (!moved.current) return;
    event.preventDefault();
    event.stopPropagation();
    moved.current = false;
  };

  const subject = encodeURIComponent(data.email_subject);
  const body = encodeURIComponent(data.email_body);
  const mail = onPhone
    ? { href: `mailto:${data.email}?subject=${subject}&body=${body}` }
    : { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.email)}&su=${subject}&body=${body}`, target: '_blank', rel: 'noopener noreferrer' };

  // Beside the buttons, and always fully on screen wherever they were dragged to
  const toggleMenu = () => {
    if (menu) return setMenu(null);
    const rect = box.current.getBoundingClientRect();
    const screen = document.documentElement.clientWidth;
    // Narrow the panel to the space beside the buttons rather than covering them
    const before = rect.left - 26;
    const after = screen - rect.right - 26;
    const onLeft = before >= after;
    const width = Math.max(200, Math.min(270, onLeft ? before : after));
    let left = onLeft ? rect.left - width - 14 : rect.right + 14;
    left = Math.max(12, Math.min(left, screen - width - 12));
    setCopied(false);
    return setMenu({ left: left - rect.left, width });
  };

  return (
    <div ref={box} className="floating" style={{ translate: `${offset.x}px ${offset.y}px` }}
      onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onClickCapture={afterDrag}>
      {data.show_whatsapp && (
        <a className="fab whatsapp" draggable={false} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp"
          href={`https://wa.me/${data.whatsapp_number}?text=${encodeURIComponent(data.whatsapp_message)}`}>
          <WhatsAppIcon />
        </a>
      )}
      {data.show_call && (
        <a className="fab call" draggable={false} aria-label={`Call ${data.phone}`} title="Call" href={`tel:${data.phone.replace(/[^+\d]/g, '')}`}>
          <Phone size={24} aria-hidden="true" />
        </a>
      )}
      {data.show_email && (
        <button type="button" className="fab email" aria-label="Email us" title="Email" aria-haspopup="true" aria-expanded={Boolean(menu)} onClick={toggleMenu}>
          {menu ? <X size={24} aria-hidden="true" /> : <Mail size={25} aria-hidden="true" />}
        </button>
      )}
      {menu && (
        <div className="floating-menu" style={menu}>
          <header>
            <strong>Email us</strong>
            <span>{data.email}</span>
          </header>
          <a {...mail} onClick={() => setMenu(null)}>
            <i><Send size={18} aria-hidden="true" /></i>
            <span><b>Gmail</b><small>{onPhone ? 'Opens your mail app' : 'Write a new message'}</small></span>
            <ChevronRight size={18} aria-hidden="true" />
          </a>
          <button type="button" className={copied ? 'done' : undefined} onClick={() => copyText(data.email).then(() => setCopied(true)).catch(() => window.prompt('Copy the email address:', data.email))}>
            <i>{copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}</i>
            <span role="status"><b>{copied ? 'Copied!' : 'Copy email'}</b><small>{copied ? 'Paste it anywhere' : 'Copy the address'}</small></span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
