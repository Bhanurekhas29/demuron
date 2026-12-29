import { useCallback, useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { apiRequest } from '../../services/api.js';
import { exportEnquiries } from '../../services/enquiries.js';
import { useSite } from '../../config/SiteContext.jsx';
import { formatDateTime } from '../../utils/dateTime.js';
import { LoadState } from '../components/Form.jsx';
import engineer from '../assets/admin-engineer.webp';
import './dashboard.css';

// A service keeps its colour wherever it lands in the list
const SERVICE_COLORS = ['#2a78d6', '#e0700c', '#7b4fd0', '#0f8a7e', '#c2410c'];
const AVATAR_COLORS = ['#c2410c', '#1d5fb8', '#0b6e64', '#5a35a8'];

function greeting(now) {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Dubai' }).format(now));
  if (hour < 12) return 'Good morning';
  return hour < 17 ? 'Good afternoon' : 'Good evening';
}

const today = (now) => new Intl.DateTimeFormat('en-GB', {
  weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Dubai',
}).format(now);

const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();

export default function Dashboard() {
  const { admin, notify, timeFormat } = useOutletContext();
  const { name } = useSite();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const can = (page) => admin.role === 'Super Admin' || Boolean(admin.permissions?.[page]?.view);

  const load = useCallback(async () => {
    setError('');
    try {
      setData(await apiRequest('dashboard/index.php'));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    load();
    window.addEventListener('enquiries-changed', load);
    return () => window.removeEventListener('enquiries-changed', load);
  }, [load]);

  const download = async () => {
    try {
      const file = await exportEnquiries({});
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file.blob);
      link.download = file.name ?? `${name}-enquiries.xlsx`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const now = new Date();
  const enquiries = data?.enquiries;
  const months = enquiries?.months ?? [];
  const thisMonth = months.at(-1)?.count ?? 0;
  const change = thisMonth - (months.at(-2)?.count ?? 0);
  const tallest = Math.max(1, ...months.map((month) => month.count));
  const serviceNames = (enquiries?.services ?? []).map((service) => service.name).sort();
  const actions = [
    can('home') && { to: '/admin/pages/home', label: 'Edit Home page', note: 'Banner, sections, photos', tone: 'blue' },
    can('projects') && { to: '/admin/pages/projects', label: 'Manage projects', note: 'Photos and details', tone: 'orange' },
    can('footer') && { to: '/admin/pages/footer', label: 'Contact details', note: 'Address, phone and email', tone: 'purple' },
    enquiries?.total > 0 && { onClick: download, label: 'Export to Excel', note: 'Download enquiries', tone: 'green' },
  ].filter(Boolean);

  return (
    <div className="dash">
      <section className="dash-hello">
        <div>
          <h1>{greeting(now)}, {admin.full_name || admin.username} <span aria-hidden="true">👋</span></h1>
          <p>
            {today(now)} · Dubai time
            {enquiries && ` · ${enquiries.new === 0 ? 'No new enquiries.' : `You have ${enquiries.new} new ${enquiries.new === 1 ? 'enquiry' : 'enquiries'} waiting.`}`}
          </p>
        </div>
        <img src={engineer} alt="" />
      </section>

      {!data && <LoadState error={error} onRetry={load} />}

      {data && (
        <>
          <section className="dash-stats">
            {enquiries && (
              <>
                <Link className="dash-stat orange" to="/admin/enquiries">
                  <span>New enquiries</span><b>{enquiries.new}</b><em>Waiting to be read</em>
                </Link>
                <div className="dash-stat blue">
                  <span>This month</span><b>{thisMonth}</b>
                  <em>{change === 0 ? 'Same as last month' : `${change > 0 ? '▲' : '▼'} ${Math.abs(change)} ${change > 0 ? 'more' : 'fewer'} than last month`}</em>
                </div>
                <div className="dash-stat green">
                  <span>All enquiries</span><b>{enquiries.total}</b><em>{enquiries.since ? `Since ${enquiries.since}` : 'None yet'}</em>
                </div>
              </>
            )}
            <div className="dash-stat purple">
              <span>Projects on website</span><b>{data.projects.total}</b><em>{data.projects.featured} shown on Home</em>
            </div>
          </section>

          {enquiries && (
            <section className="dash-two">
              <div className="dash-card">
                <h2>Enquiries in the last 6 months</h2>
                <p className="dash-sub">Number received each month</p>
                <ul className="dash-bars">
                  {months.map((month) => (
                    <li key={month.name} title={`${month.name}: ${month.count}`}>
                      <strong>{month.count}</strong>
                      <i style={{ height: `${(month.count / tallest) * 140}px` }} />
                      <span>{month.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="dash-card">
                <h2>What people ask for</h2>
                <p className="dash-sub">Share of all {enquiries.total} enquiries</p>
                {enquiries.services.length === 0 && <p>No enquiries yet.</p>}
                {enquiries.services.map((service) => (
                  <div className="dash-service" key={service.name}>
                    <p><span>{service.name}</span><b>{service.count}</b></p>
                    <div className="dash-track">
                      <i style={{ width: `${(service.count / enquiries.total) * 100}%`, background: SERVICE_COLORS[serviceNames.indexOf(service.name)] }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className={enquiries ? 'dash-two' : 'dash-one'}>
            {enquiries && (
              <div className="dash-card">
                <h2>Latest enquiries</h2>
                <p className="dash-sub">Newest first</p>
                {enquiries.latest.length === 0 && <p>No enquiries yet.</p>}
                <ul className="dash-latest">
                  {enquiries.latest.map((item, index) => (
                    <li key={item.id}>
                      <Link to={`/admin/enquiries?id=${item.id}`}>
                        <i style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length] }} aria-hidden="true">{initials(item.name)}</i>
                        <span><strong>{item.name}</strong><small>{item.service}</small></span>
                        <time>{formatDateTime(item.created_at, timeFormat)}</time>
                        <span className={`dash-pill ${item.status}`}>{item.status === 'unread' ? '● New' : '✓ Read'}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {actions.length > 0 && (
              <div className="dash-card">
                <h2>Quick actions</h2>
                <p className="dash-sub">Jump straight to a page</p>
                <div className="dash-quick">
                  {actions.map(({ to, onClick, label, note, tone }) => (to
                    ? <Link key={label} to={to} className={tone}>{label}<small>{note}</small></Link>
                    : <button key={label} type="button" onClick={onClick} className={tone}>{label}<small>{note}</small></button>))}
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
