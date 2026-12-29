import { useEffect, useRef, useState } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Building, Building2, Clock, Mail, MapPin, Navigation, Phone, Send, SquarePen, User, X } from 'lucide-react';
import { useSite } from '../config/SiteContext.jsx';
import { apiRequest } from '../services/api.js';
import { Button, photo } from './AboutUs.jsx';
import { Steps, Questions } from './Services.jsx';
import './contact.css';

// A heading's final full stop is shown in orange
function Dotted({ text }) {
  return text.endsWith('.') ? <>{text.slice(0, -1)}<b>.</b></> : text;
}

function Hero({ data: { settings: s }, contact }) {
  const phone = contact?.phone?.replace(/[^+\d]/g, '');
  return (
    <section className="au-hero ct-hero" style={photo(s.image)}>
      <p className="au-label">{s.label}</p>
      <h1><span>{s.title}</span> <em>{s.highlight}</em> <span><Dotted text={s.title_end} /></span></h1>
      {s.alt && <span className="visually-hidden" role="img" aria-label={s.alt} />}
      {s.description && <p className="au-hero-text">{s.description}</p>}
      {(s.show_button || (s.show_call && phone)) && (
        <div className="au-buttons">
          {s.show_button && s.button_label && <Button label={s.button_label} link="/contact-us#enquiry" className="primary" />}
          {s.show_call && s.call_label && phone && <a className="outline" href={`tel:${phone}`}>{s.call_label}</a>}
        </div>
      )}
    </section>
  );
}

// The same rules are checked again by the server
const RULES = {
  full_name: (v) => (/^[\p{L}\p{M} .'’-]{2,100}$/u.test(v) ? '' : 'Please enter your name.'),
  company_name: (v) => (!v || (v.length >= 2 && v.length <= 120) ? '' : 'Please enter your company name.'),
  email: (v) => (v.length <= 190 && /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(v) ? '' : 'Please enter a valid email address.'),
  phone: (v) => {
    const digits = v.replace(/\D/g, '').length;
    return /^\+?[\d\s()-]{7,30}$/.test(v) && digits >= 7 && digits <= 15 ? '' : 'Please enter a valid phone number.';
  },
  service: (v) => (v ? '' : 'Please choose a service.'),
  project_location: (v) => (v.length >= 2 && v.length <= 120 ? '' : 'Please enter the project location.'),
  message: (v) => {
    if (v.length > 2000) return 'Please keep the message under 2000 characters.';
    if (!v) return 'Please add a short message.';
    return v.length >= 10 ? '' : 'Please write at least 10 characters.';
  },
};
const FIELDS = [
  { name: 'full_name', key: 'name', Icon: User, max: 100, autoComplete: 'name' },
  { name: 'company_name', key: 'company', optional: true, Icon: Building2, max: 120, autoComplete: 'organization' },
  { name: 'email', key: 'email', Icon: Mail, max: 190, type: 'email', autoComplete: 'email' },
  { name: 'phone', key: 'phone', Icon: Phone, max: 30, type: 'tel', autoComplete: 'tel' },
  { name: 'service', key: 'service' },
  { name: 'project_location', key: 'location', Icon: MapPin, max: 120 },
  { name: 'message', key: 'message', max: 2000 },
];
const empty = Object.fromEntries([...FIELDS.map((f) => [f.name, '']), ['website', '']]);

// Shown over the page once an enquiry has been saved
function SentPopup({ message, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);
  return (
    <dialog ref={dialog} className="ct-sent" onClose={onClose} aria-labelledby="ct-sent-title" aria-describedby="ct-sent-text">
      <button type="button" className="ct-sent-x" aria-label="Close" onClick={() => dialog.current.close()}><X size={20} /></button>
      <svg className="ct-sent-art" viewBox="0 0 330 210" aria-hidden="true">
        <rect className="sky" width="330" height="210" />
        <circle className="halo" cx="165" cy="112" r="86" />
        <circle className="halo two" cx="165" cy="112" r="62" />
        <g className="gold">
          <path d="M58 52l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
          <path d="M276 120l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" />
        </g>
        <g className="cyan"><circle cx="262" cy="48" r="6" /><circle cx="52" cy="142" r="4" /></g>
        <path className="back" d="M95 100L165 52l70 48v72H95Z" />
        <g className="letter">
          <rect x="112" y="60" width="106" height="98" rx="8" />
          <path d="M128 82h50M128 98h74M128 114h62" />
        </g>
        <path className="front" d="M95 100l70 46 70-46v72a8 8 0 0 1-8 8H103a8 8 0 0 1-8-8Z" />
        <path className="fold" d="M97 178l68-48 68 48" />
        <g className="seal">
          <circle cx="228" cy="80" r="27" />
          <path d="M216 80l8 8 16-17" />
        </g>
      </svg>
      <h3 id="ct-sent-title">Enquiry Sent!</h3>
      <p id="ct-sent-text">{message}</p>
      <button type="button" className="ct-sent-done" onClick={() => dialog.current.close()}>Done</button>
    </dialog>
  );
}

function EnquiryForm({ settings: s, options }) {
  const [params] = useSearchParams();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);

  // A link such as /contact-us?service=… opens the form with that service chosen
  const wanted = params.get('service');
  useEffect(() => {
    const match = options.find((option) => option.title === wanted || option.anchor === wanted);
    if (match) setValues((old) => ({ ...old, service: match.title }));
  }, [wanted, options]);

  const change = (name, value) => {
    // The phone field takes digits and the usual separators only, typed or pasted
    if (name === 'phone') value = value.replace(/[^\d\s()+-]/g, '');
    setValues((old) => ({ ...old, [name]: value }));
    if (errors[name]) setErrors((old) => ({ ...old, [name]: '' }));
  };
  const showErrors = (found) => {
    setErrors(found);
    const first = FIELDS.find((field) => found[field.name]);
    if (first) document.getElementById(`ct-${first.name}`)?.focus();
  };

  const submit = async (event) => {
    event.preventDefault();
    setResult(null);
    const found = Object.fromEntries(FIELDS.map((f) => [f.name, RULES[f.name](values[f.name].trim())]).filter(([, message]) => message));
    showErrors(found);
    if (Object.keys(found).length) return;
    setSending(true);
    try {
      const reply = await apiRequest('enquiries/submit.php', { method: 'POST', body: values });
      setValues(empty);
      setResult({ ok: true, text: reply.message });
    } catch (error) {
      showErrors(error.errors ?? {});
      // Field mistakes and the hourly limit explain themselves
      const plain = !Object.keys(error.errors ?? {}).length && error.status !== 429;
      setResult({ ok: false, text: (plain && s.failure_message) || error.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
    <form className="ct-form" onSubmit={submit} noValidate>
      <header>
        <span><SquarePen size={30} aria-hidden="true" /></span>
        <div>
          <h3>{s.form_title}</h3>
          <p>{s.form_text}</p>
        </div>
      </header>
      {FIELDS.map(({ name, key, Icon, max, type = 'text', autoComplete, optional }) => {
        const props = {
          id: `ct-${name}`, name, value: values[name], required: !optional, onChange: (e) => change(name, e.target.value),
          'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `ct-${name}-error` : undefined,
        };
        return (
          <div key={name} className={name === 'message' ? 'ct-field wide' : 'ct-field'}>
            <label htmlFor={props.id}>{s[`${key}_label`]} {!optional && <i aria-hidden="true">*</i>}</label>
            <div className="ct-control">
              {Icon && <Icon size={18} aria-hidden="true" />}
              {name === 'service' && (
                <select {...props}>
                  <option value="">{s.service_hint}</option>
                  {options.map((option) => <option key={option.id} value={option.title}>{option.title}</option>)}
                </select>
              )}
              {name === 'message' && <textarea {...props} rows={5} maxLength={max} placeholder={s.message_hint} />}
              {name !== 'service' && name !== 'message' && <input {...props} type={type} maxLength={max} autoComplete={autoComplete} inputMode={name === 'phone' ? 'tel' : undefined} placeholder={s[`${key}_hint`]} />}
            </div>
            {errors[name] && <p className="ct-error" id={`ct-${name}-error`} role="alert">{errors[name]}</p>}
          </div>
        );
      })}
      {/* Left empty by people; bots fill it in */}
      <input className="ct-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={(e) => change('website', e.target.value)} />
      <div className="wide">
        <button type="submit" disabled={sending}>{sending ? 'Sending…' : s.button_label} <Send size={18} aria-hidden="true" /></button>
        {result && !result.ok && <p className="ct-result" role="alert">{result.text}</p>}
        {s.privacy_note && <p className="ct-privacy">{s.privacy_note}</p>}
      </div>
    </form>
    {result?.ok && <SentPopup message={result.text} onClose={() => setResult(null)} />}
    </>
  );
}

function Touch({ data: { settings: s, cards }, contact }) {
  const c = contact ?? {};
  const channels = [
    s.show_phone && c.phone && ['Phone Number', Phone, <a href={`tel:${c.phone.replace(/[^+\d]/g, '')}`}>{c.phone}</a>],
    s.show_email && c.email && ['Email Address', Mail, <a href={`mailto:${c.email}?subject=${encodeURIComponent(c.email_subject)}&body=${encodeURIComponent(c.email_body)}`}>{c.email}</a>],
    s.show_address && c.address_main && ['Office Address', Building, <>{c.address_main}<br />{c.address_area}<br />{c.address_details}</>],
    s.hours && [s.hours_label, Clock, s.hours],
  ].filter(Boolean);
  return (
    <section className="ct-touch" id="enquiry">
      <div>
        <p className="ct-kicker">{s.label}</p>
        <h2>{s.title} <em>{s.highlight}</em></h2>
        <p className="ct-intro">{s.description}</p>
        <ul>
          {channels.map(([label, Shape, content]) => (
            <li key={label}>
              <Shape size={26} aria-hidden="true" />
              <div><strong>{label}</strong><span>{content}</span></div>
            </li>
          ))}
        </ul>
      </div>
      <EnquiryForm settings={s} options={cards} />
    </section>
  );
}

function Office({ data: { settings: s }, contact }) {
  const address = [contact?.address_main, contact?.address_area].filter(Boolean);
  const map = s.show_map && s.map_query;
  return (
    <section className={map ? 'ct-office' : 'ct-office no-map'}>
      <div>
        <p className="au-label">{s.label}</p>
        <h2>{s.title} <em>{s.highlight}</em></h2>
        {s.description && <p className="ct-intro">{s.description}</p>}
        {address.length > 0 && (
          <p className="ct-address"><i><MapPin size={22} aria-hidden="true" /></i><span>{address.map((line) => <span key={line}>{line}</span>)}</span></p>
        )}
        {map && (
          <a className="ct-directions" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.map_query)}`}>
            <Navigation size={18} aria-hidden="true" /> Get Directions
          </a>
        )}
      </div>
      {map && (
        <div className="ct-map">
          <iframe title={s.map_title || 'Map showing our office'} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(s.map_query)}&output=embed`} />
        </div>
      )}
    </section>
  );
}

function Connect({ data: { settings: s } }) {
  return (
    <section className="au-connect ct-connect">
      <div style={photo(s.image)}>
        <p className="au-label">{s.label}</p>
        <h2>{s.title}<span><em>{s.highlight}</em> <Dotted text={s.title_end} /></span></h2>
        {s.description && <p>{s.description}</p>}
        {s.alt && <span className="visually-hidden" role="img" aria-label={s.alt} />}
        <div className="au-buttons">
          {s.show_button && <Button label={s.button_label} link={s.button_link} className="outline" />}
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  const { name } = useSite();
  const { hash, key } = useLocation();
  const [sections, setSections] = useState({});
  const [contact, setContact] = useState(null);
  usePageMeta('contact-us', `Contact Us | ${name}`, name);
  useEffect(() => {
    apiRequest('public/page.php?page=contact-us').then((result) => setSections(result.sections)).catch(() => setSections({}));
    apiRequest('public/footer.php').then((result) => setContact(result.footer.settings)).catch(() => setContact(null));
  }, []);
  useEffect(() => {
    // #enquiry and #enquiry-form both mean the form; go there at once
    if (hash && sections.form) document.getElementById(hash.startsWith('#enquiry') ? 'enquiry' : hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [hash, key, sections.form]);

  return (
    <div className="about-page contact-page">
      {sections.hero && <Hero data={sections.hero} contact={contact} />}
      {sections.form && <Touch data={sections.form} contact={contact} />}
      {sections.steps && <Steps data={sections.steps} />}
      {sections.location && <Office data={sections.location} contact={contact} />}
      {sections.faq && <Questions data={sections.faq} />}
      {sections.connect && <Connect data={sections.connect} />}
    </div>
  );
}
