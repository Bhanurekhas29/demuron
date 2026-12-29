import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, useOutletContext, useSearchParams } from 'react-router-dom';
import { Archive, ArchiveRestore, Check, Copy, Download, Inbox, Mail, Trash2, X } from 'lucide-react';
import { archiveEnquiry, deleteEnquiry, exportEnquiries, getEnquiry, listEnquiries, setEnquiryStatus } from '../../services/enquiries.js';
import { useSite } from '../../config/SiteContext.jsx';
import { formatDateTime } from '../../utils/dateTime.js';
import { PageHeader, Card, LoadState } from '../components/Form.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import DateField from '../components/DateField.jsx';
import './enquiries.css';

const EMPTY = { q: '', status: '', from: '', to: '' };
// Tells the bell in the top bar to count again
const changed = () => window.dispatchEvent(new Event('enquiries-changed'));
const Status = ({ value }) => <span className={`status ${value}`}>{value === 'unread' ? 'Unread' : 'Read'}</span>;

// Copies an email address or phone number; the icon turns into a tick for a moment
function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      window.prompt(`Copy the ${label}:`, value);
    }
  };

  return (
    <button type="button" className={copied ? 'icon-btn copy-btn copied' : 'icon-btn copy-btn'} onClick={copy}
      aria-label={`Copy ${label}`} title={copied ? 'Copied' : `Copy ${label}`}>
      {copied ? <Check size={18} /> : <Copy size={18} />}
      <span className="visually-hidden" role="status">{copied ? 'Copied' : ''}</span>
    </button>
  );
}

function Detail({ enquiry, timeFormat, canEdit, canDelete, onUnread, onArchive, onDelete, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);
  const rows = [
    ['Company', enquiry.company_name || '—'],
    ['Email', <><a href={`mailto:${enquiry.email}`}>{enquiry.email}</a><CopyButton value={enquiry.email} label="email" /></>],
    ['Phone', <><a href={`tel:${enquiry.phone.replace(/[^+\d]/g, '')}`}>{enquiry.phone}</a><CopyButton value={enquiry.phone} label="phone number" /></>],
    ['Service', enquiry.service],
    ['Project location', enquiry.project_location],
    ['Received', `${formatDateTime(enquiry.created_at, timeFormat)}, Dubai time`],
  ];
  return (
    <dialog ref={dialog} className="modal enquiry-modal" onClose={onClose} aria-labelledby="enquiry-name">
      <div className="modal-head">
        <h2 id="enquiry-name">{enquiry.full_name}</h2>
        <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body">
        <dl>
          {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="enquiry-message">{enquiry.message}</p>
      </div>
      <div className="modal-foot">
        {canDelete && enquiry.archived_at && <button type="button" className="btn btn-outline danger with-icon" onClick={onDelete}><Trash2 size={17} /> Delete</button>}
        {canEdit && (enquiry.archived_at
          ? <button type="button" className="btn btn-outline with-icon" onClick={() => onArchive(false)}><ArchiveRestore size={17} /> Restore</button>
          : (
            <>
              <button type="button" className="btn btn-outline with-icon" onClick={() => onArchive(true)}><Archive size={17} /> Archive</button>
              <button type="button" className="btn btn-outline with-icon" onClick={onUnread}><Mail size={17} /> Mark as unread</button>
            </>
          ))}
        <button type="button" className="btn" onClick={onClose}>Close</button>
      </div>
    </dialog>
  );
}

export default function Enquiries() {
  const { admin, notify, timeFormat } = useOutletContext();
  const { name } = useSite();
  const can = (action) => admin.role === 'Super Admin' || Boolean(admin.permissions?.enquiries?.[action]);
  const [params, setParams] = useSearchParams();
  const openId = params.get('id');
  const [query, setQuery] = useState({ ...EMPTY, archived: '', page: 1 });
  const archived = query.archived === '1';
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [detail, setDetail] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [exporting, setExporting] = useState(false);
  const latest = useRef(0);

  const load = useCallback(() => {
    const request = ++latest.current;
    setError('');
    // Only the newest answer is shown, however the replies arrive
    return listEnquiries(query)
      .then((result) => request === latest.current && setData(result))
      .catch((err) => request === latest.current && setError(err.message));
  }, [query]);

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [load]);
  useEffect(() => {
    window.addEventListener('enquiries-read', load);
    return () => window.removeEventListener('enquiries-read', load);
  }, [load]);

  // ?id= opens an enquiry, whether it was clicked here, in the bell or in the search box
  useEffect(() => {
    setDetail(null);
    if (!openId || !can('view')) return undefined;
    let wanted = true;
    getEnquiry(openId).then(async ({ enquiry }) => {
      if (!wanted) return;
      setDetail(enquiry);
      if (enquiry.status === 'unread' && can('edit')) {
        await setEnquiryStatus(enquiry.id, 'read');
        changed();
        load();
      }
    }).catch((err) => {
      notify(err.message, 'error');
      setParams({}, { replace: true });
    });
    return () => { wanted = false; };
  }, [openId]);

  if (!can('view')) return <Navigate to="/admin/dashboard" replace />;

  const close = () => setParams({}, { replace: true });
  const filter = (patch) => setQuery((old) => ({ ...old, ...patch, page: 1 }));
  const filtered = Object.keys(EMPTY).some((key) => query[key] !== '');

  const act = async (action) => {
    try {
      const result = await action();
      notify(result.message);
      close();
      changed();
      load();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const download = async () => {
    setExporting(true);
    try {
      const { page, ...filters } = query;
      const file = await exportEnquiries(filters);
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file.blob);
      link.download = file.name ?? `${name}-enquiries.xlsx`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setExporting(false);
    }
  };

  const from = data && data.total ? (data.page - 1) * data.per_page + 1 : 0;
  const to = data ? Math.min(data.page * data.per_page, data.total) : 0;

  return (
    <>
      <PageHeader title="Enquiries" description="Messages sent from the website contact form. All times are Dubai time.">
        <button type="button" className="btn with-icon" onClick={download} disabled={exporting || !data?.total}>
          <Download size={18} /> {exporting ? 'Preparing…' : 'Export to Excel'}
        </button>
      </PageHeader>
      <div className="tabs" role="tablist" aria-label="Enquiry folders">
        {[['', 'Inbox', Inbox], ['1', 'Archived', Archive]].map(([value, label, Icon]) => (
          <button type="button" key={label} role="tab" aria-selected={query.archived === value}
            onClick={() => { if (query.archived !== value) { setData(null); setQuery({ ...EMPTY, archived: value, page: 1 }); } }}>
            <Icon size={18} /> {label}
          </button>
        ))}
      </div>
      <Card>
        <div className="filters enquiry-filters">
          <input type="search" aria-label="Search enquiries" placeholder="Search name, company, email, phone, service" value={query.q} onChange={(e) => filter({ q: e.target.value })} />
          <select aria-label="Status filter" value={query.status} onChange={(e) => filter({ status: e.target.value })}>
            <option value="">All</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
          <DateField label="From" value={query.from} onChange={(value) => filter({ from: value })} />
          <DateField label="To" value={query.to} onChange={(value) => filter({ to: value })} />
          <button type="button" className="btn btn-outline" disabled={!filtered} onClick={() => filter(EMPTY)}>Clear</button>
        </div>

        {!data || error ? <LoadState error={error} onRetry={load} /> : !data.items.length ? (
          <div className="state">
            <Mail size={42} aria-hidden="true" />
            <p>{filtered ? 'No enquiries match your filters.' : archived ? 'No archived enquiries.' : 'No enquiries yet.'}</p>
            {filtered && <button type="button" className="btn btn-outline" onClick={() => filter(EMPTY)}>Clear filters</button>}
          </div>
        ) : (
          <table className="data enquiry-table">
            <thead><tr><th>Name</th><th>Service</th><th>Email</th><th>Phone</th><th>Received</th><th>Status</th></tr></thead>
            <tbody>
              {data.items.map((item) => (
                <tr key={item.id} className={item.status} onClick={() => setParams({ id: item.id })}>
                  <td data-label="Name">
                    <button type="button" className="enquiry-open">
                      {item.status === 'unread' && <i aria-hidden="true" />}
                      <span>{item.full_name}<small>{item.company_name}</small></span>
                    </button>
                  </td>
                  <td data-label="Service">{item.service}</td>
                  <td data-label="Email">{item.email}</td>
                  <td data-label="Phone">{item.phone}</td>
                  <td data-label="Received">{formatDateTime(item.created_at, timeFormat)}</td>
                  <td data-label="Status"><Status value={item.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {data && (
          <div className="pager">
            <span>Showing {from} to {to} of {data.total}</span>
            <span>
              <button type="button" className="btn btn-outline" disabled={data.page <= 1} onClick={() => setQuery({ ...query, page: data.page - 1 })}>Previous</button>
              <button type="button" className="btn btn-outline" disabled={to >= data.total} onClick={() => setQuery({ ...query, page: data.page + 1 })}>Next</button>
            </span>
          </div>
        )}
      </Card>

      {detail && (
        <Detail enquiry={detail} timeFormat={timeFormat} canEdit={can('edit')} canDelete={admin.role === 'Super Admin'} onClose={close}
          onArchive={(value) => act(() => archiveEnquiry(detail.id, value))}
          onUnread={() => act(() => setEnquiryStatus(detail.id, 'unread'))} onDelete={() => setConfirm(true)} />
      )}
      <ConfirmDialog open={confirm} message="Delete this enquiry permanently? This cannot be undone." confirmLabel="Delete"
        onCancel={() => setConfirm(false)} onConfirm={() => { setConfirm(false); act(() => deleteEnquiry(detail.id)); }} />
    </>
  );
}
