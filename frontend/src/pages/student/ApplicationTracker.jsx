import React, { useState, useEffect, useMemo } from 'react';
import { Briefcase, Plus, Trash2, CalendarDays, Search, Trophy } from 'lucide-react';

const STORAGE_KEY = 'ppp-applications';

const STATUSES = [
  { value: 'applied', label: 'Applied', chip: 'bg-blue-500/10 text-blue-400 border-blue-500/25' },
  { value: 'test', label: 'Online test', chip: 'bg-amber-500/10 text-amber-400 border-amber-500/25' },
  { value: 'interview', label: 'Interview', chip: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/25' },
  { value: 'offer', label: 'Offer', chip: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' },
  { value: 'rejected', label: 'Rejected', chip: 'bg-rose-500/10 text-rose-400 border-rose-500/25' },
];

const statusOf = (value) => STATUSES.find((s) => s.value === value) || STATUSES[0];

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const EMPTY_FORM = { company: '', role: '', status: 'applied', date: '', notes: '' };

const ApplicationTracker = () => {
  const [items, setItems] = useState(load);
  const [form, setForm] = useState(EMPTY_FORM);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable: list still works for this session */
    }
  }, [items]);

  const counts = useMemo(() => {
    const c = { all: items.length };
    STATUSES.forEach((s) => {
      c[s.value] = items.filter((i) => i.status === s.value).length;
    });
    return c;
  }, [items]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((i) => filter === 'all' || i.status === filter)
      .filter((i) => !q || `${i.company} ${i.role}`.toLowerCase().includes(q))
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.id - a.id);
  }, [items, filter, query]);

  const submit = (e) => {
    e.preventDefault();
    if (!form.company.trim()) {
      setError('Enter the company name.');
      return;
    }
    setError('');
    setItems((prev) => [
      { ...form, company: form.company.trim(), role: form.role.trim(), notes: form.notes.trim(), id: Date.now() },
      ...prev,
    ]);
    setForm(EMPTY_FORM);
  };

  const updateStatus = (id, status) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const inputCls =
    'w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-blue-400';

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-blue-400" aria-hidden="true" />
          Application Tracker
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Track every company you apply to, from first application to offer. Saved in this browser.
        </p>
      </div>

      {/* Pipeline summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
          <p className="text-xs text-slate-400">Total</p>
          <p className="text-2xl font-extrabold text-white tabular-nums">{counts.all}</p>
        </div>
        {STATUSES.map((s) => (
          <div key={s.value} className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
            <p className="text-xs text-slate-400">{s.label}</p>
            <p className="text-2xl font-extrabold text-white tabular-nums">{counts[s.value]}</p>
          </div>
        ))}
      </div>

      {/* Add form */}
      <form
        onSubmit={submit}
        noValidate
        className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg"
      >
        <h2 className="text-sm font-bold text-white mb-3">Add application</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="app-company" className="block text-xs text-slate-400 mb-1">Company *</label>
            <input
              id="app-company"
              className={inputCls}
              value={form.company}
              maxLength={60}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'app-error' : undefined}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="app-role" className="block text-xs text-slate-400 mb-1">Role</label>
            <input
              id="app-role"
              className={inputCls}
              value={form.role}
              maxLength={60}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="app-status" className="block text-xs text-slate-400 mb-1">Stage</label>
            <select
              id="app-status"
              className={inputCls}
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="app-date" className="block text-xs text-slate-400 mb-1">Date</label>
            <input
              id="app-date"
              type="date"
              className={inputCls}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
          <div className="md:col-span-2 lg:col-span-4">
            <label htmlFor="app-notes" className="block text-xs text-slate-400 mb-1">Notes</label>
            <input
              id="app-notes"
              className={inputCls}
              value={form.notes}
              maxLength={160}
              placeholder="Rounds, topics to revise, contact person"
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
        </div>
        {error && (
          <p id="app-error" role="alert" className="mt-2 text-xs text-rose-400">{error}</p>
        )}
        <button
          type="submit"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add application
        </button>
      </form>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by stage">
          {[{ value: 'all', label: 'All' }, ...STATUSES].map((s) => (
            <button
              key={s.value}
              type="button"
              aria-pressed={filter === s.value}
              onClick={() => setFilter(s.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-blue-400 ${
                filter === s.value
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'border-slate-700 text-slate-300 hover:bg-slate-800/60'
              }`}
            >
              {s.label} <span className="tabular-nums opacity-80">({counts[s.value]})</span>
            </button>
          ))}
        </div>
        <div className="relative sm:w-64">
          <label htmlFor="app-search" className="sr-only">Search applications</label>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" aria-hidden="true" />
          <input
            id="app-search"
            className={`${inputCls} pl-9`}
            placeholder="Search company or role"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* List */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
          <Trophy className="h-8 w-8 mx-auto text-slate-500" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-white">
            {items.length === 0 ? 'No applications yet' : 'Nothing matches this filter'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {items.length === 0
              ? 'Add the first company you applied to using the form above.'
              : 'Try another stage or clear the search.'}
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {visible.map((i) => {
            const s = statusOf(i.status);
            return (
              <li
                key={i.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-lg flex flex-col md:flex-row md:items-center gap-3 justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-white truncate">{i.company}</h3>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${s.chip}`}>
                      {s.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {i.role || 'Role not set'}
                    {i.date && (
                      <span className="inline-flex items-center gap-1 ml-3">
                        <CalendarDays className="h-3 w-3" aria-hidden="true" />
                        {new Date(`${i.date}T00:00:00`).toLocaleDateString(undefined, {
                          day: 'numeric', month: 'short', year: 'numeric',
                        })}
                      </span>
                    )}
                  </p>
                  {i.notes && <p className="text-xs text-slate-300 mt-1.5 break-words">{i.notes}</p>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <label htmlFor={`st-${i.id}`} className="sr-only">Stage for {i.company}</label>
                  <select
                    id={`st-${i.id}`}
                    value={i.status}
                    onChange={(e) => updateStatus(i.id, e.target.value)}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400"
                  >
                    {STATUSES.map((st) => (
                      <option key={st.value} value={st.value}>{st.label}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => remove(i.id)}
                    aria-label={`Delete application to ${i.company}`}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default ApplicationTracker;
