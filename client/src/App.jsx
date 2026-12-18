import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from './api.js';

const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];
const TYPES = ['Internship', 'Full-time', 'Part-time'];
const CLOSED = new Set(['Offer', 'Rejected', 'Withdrawn']);

function today() {
  const n = new Date();
  return [n.getFullYear(), String(n.getMonth() + 1).padStart(2, '0'), String(n.getDate()).padStart(2, '0')].join('-');
}
function formatDate(date) {
  if (!date) return '—';
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    .format(new Date(date + 'T00:00:00'));
}
const emptyForm = () => ({
  company: '', role: '', type: 'Internship', status: 'Applied',
  appliedDate: today(), followUpDate: '', notes: ''
});
function formData(application) {
  if (!application) return emptyForm();
  return Object.fromEntries(Object.keys(emptyForm()).map(key => [key, application[key] ?? '']));
}

function ApplicationForm({ application, onClose, onSave }) {
  const [data, setData] = useState(() => formData(application));
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const dialog = useRef(null);

  useEffect(() => { dialog.current.showModal(); }, []);

  function change(event) {
    const { name, value } = event.target;
    setData(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: '' }));
  }
  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setErrors({});
    setError('');
    try {
      await onSave(data);
      onClose();
    } catch (err) {
      setError(err.message);
      setErrors(err.fields ?? {});
    } finally {
      setSaving(false);
    }
  }
  const fieldError = name => errors[name] ? <span className="field-error" id={name + '-error'}>{errors[name]}</span> : null;
  const props = name => ({ name, value: data[name], onChange: change, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? name + '-error' : undefined });
  return (
    <dialog ref={dialog} className="dialog" aria-labelledby="form-title"
      onCancel={event => { event.preventDefault(); if (!saving) onClose(); }}>
      <div className="dialog-head">
        <h2 id="form-title">{application ? 'Edit application' : 'New application'}</h2>
        <button className="icon-button" aria-label="Close form" onClick={onClose} disabled={saving}>×</button>
      </div>
      <form onSubmit={submit}>
        {error && <p className="error" role="alert">{error}</p>}
        <fieldset disabled={saving}>
          <div className="form-grid">
            <label>Company <input {...props('company')} placeholder="e.g. Horizon Labs" maxLength={100} required autoFocus />{fieldError('company')}</label>
            <label>Role <input {...props('role')} placeholder="e.g. Software Developer Intern" maxLength={100} required />{fieldError('role')}</label>
            <label>Employment type <select {...props('type')}>{TYPES.map(type => <option key={type}>{type}</option>)}</select>{fieldError('type')}</label>
            <label>Status <select {...props('status')}>{STATUSES.map(status => <option key={status}>{status}</option>)}</select>{fieldError('status')}</label>
            <label>Applied on <input type="date" required {...props('appliedDate')} />{fieldError('appliedDate')}</label>
            <label>Follow-up date <span className="optional">(optional)</span><input type="date" min={data.appliedDate} {...props('followUpDate')} />{fieldError('followUpDate')}</label>
          </div>
          <label className="notes-label">Notes <span className="optional">(optional)</span>
            <textarea {...props('notes')} maxLength={1000} rows={4} placeholder="Interview details, next steps, or a reminder..." />{fieldError('notes')}
          </label>
        </fieldset>
        <div className="dialog-actions">
          <button type="button" className="secondary" disabled={saving} onClick={onClose}>Cancel</button>
          <button type="submit" className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save application'}</button>
        </div>
      </form>
    </dialog>
  );
}

function Metrics({ applications }) {
  const count = statuses => applications.filter(a => statuses.includes(a.status)).length;
  const metrics = [
    { label: 'Total applications', count: applications.length, detail: 'All tracked opportunities' },
    { label: 'In progress', count: count(['Applied', 'Assessment', 'Interview']), detail: 'Active applications' },
    { label: 'Interviews', count: count(['Interview']), detail: 'Interview stage' },
    { label: 'Offers', count: count(['Offer']), detail: 'Successful outcomes' }
  ];
  return <section className="metrics" aria-label="Application statistics">
    {metrics.map(metric => <div className="metric" key={metric.label}>
      <span>{metric.label}</span><strong>{metric.count}</strong><small>{metric.detail}</small>
    </div>)}
  </section>;
}

function FollowUps({ applications, onEdit }) {
  const upcoming = applications.filter(a => a.followUpDate && !CLOSED.has(a.status))
    .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate)).slice(0, 5);
  return <aside className="follow-ups panel">
    <div className="panel-heading"><h2>Follow-ups</h2><span className="muted">{upcoming.length ? 'Next 5 dates' : 'No dates set'}</span></div>
    {upcoming.length ? upcoming.map(a => (
      <button className="follow-up-item" key={a._id} onClick={() => onEdit(a)}>
        <span><strong>{a.company}</strong><small>{a.role}</small></span>
        <span className={a.followUpDate < today() ? 'due overdue' : 'due'}>
          {a.followUpDate < today() ? 'Overdue · ' : ''}{formatDate(a.followUpDate)}
        </span>
      </button>
    )) : <p className="small-empty">Add a follow-up date to an active application to see it here.</p>}
  </aside>;
}

export default function App() {
  const [applications, setApplications] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const searchInput = useRef(null);
  const [status, setStatus] = useState('All');
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);

  async function load() {
    setLoading(true); setError('');
    try {
      const items = await api.list();
      setApplications(items);
      setLoaded(true);
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter(a =>
      (status === 'All' || a.status === status) &&
      (!q || [a.company, a.role].some(value => value.toLowerCase().includes(q))));
  }, [applications, search, status]);

  function clearFilters() {
    setSearch('');
    setStatus('All');
    searchInput.current.focus();
  }

  async function save(data) {
    const edit = modal?.application;
    const saved = edit ? await api.update(edit._id, data) : await api.create(data);
    setApplications(previous => edit
      ? previous.map(a => a._id === saved._id ? saved : a)
      : [saved, ...previous]);
    setNotice(edit ? 'Application updated.' : 'Application added.');
  }
  async function remove(application) {
    if (!window.confirm(`Delete the application for ${application.company}? This cannot be undone.`)) return;
    setDeleting(application._id);
    setError(''); setNotice('');
    try {
      await api.remove(application._id);
      setApplications(previous => previous.filter(a => a._id !== application._id));
      setNotice('Application deleted.');
    } catch (err) { setError(err.message); }
    finally { setDeleting(null); }
  }

  const openEdit = application => { setNotice(''); setModal({ application }); };
  return <>
    <header className="header">
      <div className="header-inner">
        <div className="brand"><span className="brand-mark">IT</span> <strong>InternTrack</strong></div>
        <span className="header-note">Your personal application workspace</span>
      </div>
    </header>
    <main className="container">
      <div className="page-head">
        <div><h1>Applications</h1><p>Stay on top of every opportunity and follow-up.</p></div>
        <button className="primary" onClick={() => { setNotice(''); setModal({ application: null }); }} disabled={!loaded || loading}>+ New application</button>
      </div>
      {loaded && <Metrics applications={applications} />}
      {error && <div className="alert error" role="alert"><span>{error}</span><button className="secondary" disabled={loading} onClick={load}>Retry</button></div>}
      {notice && <div className="alert success" role="status"><span>{notice}</span><button className="icon-button" aria-label="Dismiss notification" onClick={() => setNotice('')}>×</button></div>}
      {loading ? <section className="panel empty" role="status">Loading applications…</section>
        : !loaded ? <section className="panel empty"><h2>Unable to load applications</h2><p>Start the API and MongoDB, then retry.</p></section>
        : <div className="dashboard">
          <section className="panel applications">
            <div className="panel-heading"><div>
              <h2>Application list</h2>
              <span className="muted" role="status" aria-atomic="true">
                {filtered.length} of {applications.length} {applications.length === 1 ? 'application' : 'applications'}
              </span>
            </div></div>
            <div className="filters">
              <label className="search">
                <span>Search by company or role</span>
                <input ref={searchInput} type="search" value={search} onChange={event => setSearch(event.target.value)} />
              </label>
              <label><span>Application status</span><select value={status} onChange={event => setStatus(event.target.value)}>
                <option value="All">All statuses</option>{STATUSES.map(value => <option key={value}>{value}</option>)}
              </select></label>
              {(search.trim() || status !== 'All') && (
                <button type="button" className="secondary" onClick={clearFilters}>Clear filters</button>
              )}
            </div>
            {filtered.length ? <div className="application-list">
              {filtered.map(a => <article className="application-row" key={a._id}>
                <div className="company-avatar" aria-hidden="true">{a.company.slice(0, 2).toUpperCase()}</div>
                <div className="application-details"><h3>{a.company}</h3><p>{a.role}</p><small>{a.type} · Applied {formatDate(a.appliedDate)}</small>{a.notes && <p className="application-notes">{a.notes}</p>}</div>
                <div className="row-actions">
                  <span className={'status status-' + a.status.toLowerCase()}>{a.status}</span>
                  <div className="action-buttons">
                    <button className="text-button" onClick={() => openEdit(a)} disabled={!!deleting}>Edit</button>
                    <button className="text-button danger" onClick={() => remove(a)} disabled={!!deleting}>{deleting === a._id ? 'Deleting…' : 'Delete'}</button>
                  </div>
                </div>
              </article>)}
            </div> : <div className="empty">
              <div className="empty-icon" aria-hidden="true">+</div>
              <h3>{applications.length ? 'No matching applications' : 'Your first opportunity awaits'}</h3>
              <p>{applications.length ? 'Try another company or role, change the status, or clear filters to see all applications.' : 'Add an application to start tracking your progress.'}</p>
              {!applications.length && (
                <button className="secondary" onClick={() => setModal({ application: null })}>Add application</button>
              )}
            </div>}
          </section>
          <FollowUps applications={applications} onEdit={openEdit} />
        </div>}
    </main>
    {modal && <ApplicationForm application={modal.application} onSave={save} onClose={() => setModal(null)} />}
  </>;
}
