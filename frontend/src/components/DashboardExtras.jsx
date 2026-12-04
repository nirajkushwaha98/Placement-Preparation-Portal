import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calculator, Code2, FileText, MessageSquare, ArrowRight,
  CalendarClock, ListChecks, Plus, Trash2, Check, Lightbulb, Pencil,
} from 'lucide-react';

const safeGet = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const safeSet = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: feature still works for this session */
  }
};

const MODULES = [
  { key: 'aptitude', label: 'Aptitude', path: '/aptitude', icon: Calculator, tip: 'Take a timed aptitude test to lift your score.' },
  { key: 'coding', label: 'Coding', path: '/coding', icon: Code2, tip: 'Solve one new problem today to build momentum.' },
  { key: 'resume', label: 'Resume', path: '/resume', icon: FileText, tip: 'Upload your resume and fix the top ATS suggestions.' },
  { key: 'interview', label: 'Interview', path: '/interview', icon: MessageSquare, tip: 'Practice two interview questions out loud.' },
];

/* Recommends the module with the lowest score as the next focus. */
export const NextStepCard = ({ moduleScores = {} }) => {
  const navigate = useNavigate();
  const ranked = [...MODULES].sort(
    (a, b) => (moduleScores[a.key] || 0) - (moduleScores[b.key] || 0)
  );
  const focus = ranked[0];
  const Icon = focus.icon;
  const score = moduleScores[focus.key] || 0;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg">
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb className="h-4 w-4 text-amber-400" aria-hidden="true" />
        <h2 className="text-sm font-bold text-white">Recommended next step</h2>
      </div>
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">
            Focus on {focus.label} <span className="text-slate-400 font-normal">(current score {score}%)</span>
          </p>
          <p className="text-xs text-slate-400 mt-1">{focus.tip}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => navigate(focus.path)}
        className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      >
        Start {focus.label}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};

/* Placement drive countdown. Date is stored in the browser only. */
export const PlacementCountdown = () => {
  const KEY = 'ppp-drive-date';
  const [date, setDate] = useState(() => safeGet(KEY, ''));
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    safeSet(KEY, date);
  }, [date]);

  const daysLeft = (() => {
    if (!date) return null;
    const target = new Date(`${date}T00:00:00`);
    if (Number.isNaN(target.getTime())) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((target - today) / 86400000);
  })();

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <CalendarClock className="h-4 w-4 text-blue-400" aria-hidden="true" />
          Placement drive countdown
        </h2>
        {date && !editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            aria-label="Change drive date"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {(!date || editing) ? (
        <div>
          <label htmlFor="drive-date" className="block text-xs text-slate-400 mb-1.5">
            When is your first placement drive?
          </label>
          <input
            id="drive-date"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (e.target.value) setEditing(false);
            }}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-blue-400"
          />
        </div>
      ) : daysLeft === null ? (
        <p className="text-xs text-slate-400">That date could not be read. Pick it again.</p>
      ) : daysLeft < 0 ? (
        <p className="text-sm text-slate-300">Your drive date has passed. Set a new one to keep a target.</p>
      ) : (
        <div className="flex items-end gap-2">
          <span className="text-4xl font-extrabold text-white tabular-nums">{daysLeft}</span>
          <span className="pb-1.5 text-sm text-slate-400">
            {daysLeft === 1 ? 'day left' : daysLeft === 0 ? 'it is today' : 'days left'}
          </span>
        </div>
      )}
    </div>
  );
};

/* Simple daily checklist, saved per day in the browser. */
export const DailyGoals = () => {
  const todayKey = new Date().toISOString().slice(0, 10);
  const KEY = `ppp-goals-${todayKey}`;
  const [goals, setGoals] = useState(() =>
    safeGet(KEY, [
      { id: 1, text: 'Solve 1 coding problem', done: false },
      { id: 2, text: 'Attempt 10 aptitude questions', done: false },
    ])
  );
  const [text, setText] = useState('');

  useEffect(() => {
    safeSet(KEY, goals);
  }, [KEY, goals]);

  const done = goals.filter((g) => g.done).length;

  const addGoal = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setGoals((prev) => [...prev, { id: Date.now(), text: value, done: false }]);
    setText('');
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <ListChecks className="h-4 w-4 text-blue-400" aria-hidden="true" />
          Today&apos;s goals
        </h2>
        <span className="text-xs text-slate-400 tabular-nums" aria-live="polite">
          {done}/{goals.length} done
        </span>
      </div>

      <ul className="space-y-1.5">
        {goals.map((g) => (
          <li key={g.id} className="flex items-center gap-2 group">
            <button
              type="button"
              role="checkbox"
              aria-checked={g.done}
              aria-label={g.text}
              onClick={() =>
                setGoals((prev) => prev.map((x) => (x.id === g.id ? { ...x, done: !x.done } : x)))
              }
              className={`h-5 w-5 shrink-0 rounded border flex items-center justify-center cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                g.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-600 text-transparent'
              }`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className={`flex-1 text-xs ${g.done ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
              {g.text}
            </span>
            <button
              type="button"
              onClick={() => setGoals((prev) => prev.filter((x) => x.id !== g.id))}
              aria-label={`Remove goal: ${g.text}`}
              className="p-1.5 rounded text-slate-500 hover:text-rose-400 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </li>
        ))}
        {goals.length === 0 && <li className="text-xs text-slate-400">No goals yet. Add one below.</li>}
      </ul>

      <form onSubmit={addGoal} className="mt-3 flex gap-2">
        <label htmlFor="goal-input" className="sr-only">Add a goal for today</label>
        <input
          id="goal-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a goal"
          maxLength={80}
          className="flex-1 min-w-0 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus-visible:outline-2 focus-visible:outline-blue-400"
        />
        <button
          type="submit"
          aria-label="Add goal"
          className="px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
};
