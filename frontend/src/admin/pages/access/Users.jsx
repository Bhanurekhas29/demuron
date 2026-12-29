import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Pencil, Plus, Power } from 'lucide-react';
import { listUsers, setUserStatus } from '../../../services/access.js';
import { PageHeader, Card, LoadState } from '../../components/Form.jsx';
import UserModal from '../../components/UserModal.jsx';

export default function Users() {
  const { admin, notify } = useOutletContext();
  const [query, setQuery] = useState({ q: '', status: '', page: 1 });
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(undefined); // undefined: closed, null: new

  const load = useCallback(() => {
    setError('');
    return listUsers(query).then(setData).catch((err) => setError(err.message));
  }, [query]);

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [load]);

  const toggle = async (user) => {
    try {
      const result = await setUserStatus(user.id, user.status === 'active' ? 'inactive' : 'active');
      notify(result.message);
      load();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const from = data && data.total ? (data.page - 1) * data.per_page + 1 : 0;
  const to = data ? Math.min(data.page * data.per_page, data.total) : 0;

  return (
    <>
      <PageHeader title="Users" description="People who can log in to this admin panel.">
        <button type="button" className="btn with-icon" onClick={() => setEditing(null)}><Plus size={18} /> Add user</button>
      </PageHeader>
      <Card>
        <div className="filters">
          <input type="search" aria-label="Search users" placeholder="Search name, username, email, mobile"
            value={query.q} onChange={(e) => setQuery({ ...query, q: e.target.value, page: 1 })} />
          <select aria-label="Status filter" value={query.status} onChange={(e) => setQuery({ ...query, status: e.target.value, page: 1 })}>
            <option value="">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {!data || error ? <LoadState error={error} onRetry={load} /> : !data.users.length ? <p className="state">No users found.</p> : (
          <table className="data">
            <thead><tr><th>User</th><th>Email</th><th>Mobile</th><th>Page access</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {data.users.map((user) => (
                <tr key={user.id}>
                  <td data-label="User">
                    <span className="person">
                      <span className="avatar accent">{(user.full_name || user.username).slice(0, 1).toUpperCase()}</span>
                      <span>
                        <strong>{user.full_name || user.username}</strong>
                        {user.id === admin.id && <span className="you">You</span>}
                        <small>@{user.username}</small>
                      </span>
                    </span>
                  </td>
                  <td data-label="Email">{user.email || '—'}</td>
                  <td data-label="Mobile">{user.mobile || '—'}</td>
                  <td data-label="Page access"><span className="tag">{user.role}</span></td>
                  <td data-label="Status"><span className={`status ${user.status}`}>{user.status === 'active' ? 'Active' : 'Inactive'}</span></td>
                  <td data-label="Actions">
                    <button type="button" className="icon-btn" title="Edit user" aria-label={`Edit ${user.username}`} onClick={() => setEditing(user)}>
                      <Pencil size={18} />
                    </button>
                    <button type="button" className="icon-btn" disabled={user.id === admin.id}
                      title={user.status === 'active' ? 'Deactivate' : 'Activate'}
                      aria-label={`${user.status === 'active' ? 'Deactivate' : 'Activate'} ${user.username}`} onClick={() => toggle(user)}>
                      <Power size={18} />
                    </button>
                  </td>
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

      {editing !== undefined && (
        <UserModal user={editing} isSelf={editing?.id === admin.id} notify={notify}
          onClose={() => setEditing(undefined)}
          onSaved={() => { setEditing(undefined); load(); }} />
      )}
    </>
  );
}
