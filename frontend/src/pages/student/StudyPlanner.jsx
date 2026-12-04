import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Check, ArrowRight, RotateCcw, Target } from 'lucide-react';
import {
  generatePlan, daysUntil, toDateKey, MIN_DAYS, MAX_DAYS, DEFAULT_DAYS,
} from '../../utils/studyPlan';

const CONFIG_KEY = 'ppp-plan-config';
const DONE_KEY = 'ppp-plan-done';
const DRIVE_KEY = 'ppp-drive-date';

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: the plan still works for this session */
  }
};

const parseKey = (key) => new Date(`${key}T00:00:00`);

const formatDate = (key) =>
  parseKey(key).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

const KIND_LABEL = {
  learn: 'Learn',
  coding: 'Coding',
  aptitude: 'Aptitude',
  interview: 'Interview',
  resume: 'Resume',
  revise: 'Revise',
};

const inputCls =
  'w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-blue-400';

const StudyPlanner = () => {
  const [config, setConfig] = useState(() => read(CONFIG_KEY, null));
  const [done, setDone] = useState(() => read(DONE_KEY, {}));

  const driveDays = daysUntil(read(DRIVE_KEY, ''));
  const [days, setDays] = useState(driveDays ?? DEFAULT_DAYS);
  const [hours, setHours] = useState(2);

  useEffect(() => {
    write(DONE_KEY, done);
  }, [done]);

  const plan = useMemo(
    () => (config ? generatePlan({ days: config.days, hours: config.hours, startDate: parseKey(config.start) }) : []),
    [config],
  );

  const totalTasks = plan.reduce((n, d) => n + d.tasks.length, 0);
  const doneTasks = plan.reduce((n, d) => n + d.tasks.filter((t) => done[`${config.start}:${t.id}`]).length, 0);
  const percent = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const todayKey = toDateKey(new Date());
  const todayEntry = plan.find((d) => d.date === todayKey);
  const notStarted = config && !todayEntry && todayKey < plan[0]?.date;

  const create = (e) => {
    e.preventDefault();
    const next = {
      days: Math.min(MAX_DAYS, Math.max(MIN_DAYS, Math.round(Number(days)) || DEFAULT_DAYS)),
      hours: Number(hours),
      start: toDateKey(new Date()),
    };
    setConfig(next);
    write(CONFIG_KEY, next);
  };

  const reset = () => {
    if (!window.confirm('Delete this plan and your progress on it?')) return;
    setConfig(null);
    setDone({});
    write(CONFIG_KEY, null);
  };

  const toggle = (id) => {
    const key = `${config.start}:${id}`;
    setDone((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // A plain render function (not a component) so rows keep keyboard focus after a toggle.
  const renderTask = (task) => {
    const isDone = Boolean(done[`${config.start}:${task.id}`]);
    return (
      <li key={task.id} className="flex items-center gap-3 py-2">
        <button
          type="button"
          role="checkbox"
          aria-checked={isDone}
          aria-label={task.label}
          onClick={() => toggle(task.id)}
          className={`h-5 w-5 shrink-0 rounded border flex items-center justify-center cursor-pointer transition-colors duration-200 ${
            isDone ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-600 text-transparent'
          }`}
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <span className="w-20 shrink-0 text-xs text-slate-400">{KIND_LABEL[task.kind]}</span>
        <span className={`flex-1 text-sm ${isDone ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
          {task.label}
        </span>
        <Link
          to={task.path}
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:underline shrink-0"
        >
          Open
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </li>
    );
  };

  const weeks = [];
  for (let i = 0; i < plan.length; i += 7) weeks.push(plan.slice(i, i + 7));
  const currentWeek = todayEntry ? Math.floor((todayEntry.day - 1) / 7) : 0;

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold text-white tracking-tight flex items-center gap-2">
          <CalendarDays className="h-6 w-6 text-blue-400" aria-hidden="true" />
          Study Planner
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          A day-by-day plan that mixes concepts, coding, aptitude and interview practice until your drive.
        </p>
      </div>

      {!config ? (
        <form onSubmit={create} className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 max-w-xl space-y-4">
          <h2 className="text-sm font-semibold text-white">Create your plan</h2>
          <div>
            <label htmlFor="plan-days" className="block text-xs text-slate-400 mb-1">
              How many days do you have? ({MIN_DAYS} to {MAX_DAYS})
            </label>
            <input
              id="plan-days"
              type="number"
              min={MIN_DAYS}
              max={MAX_DAYS}
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className={inputCls}
            />
            {driveDays && (
              <p className="text-xs text-slate-400 mt-1.5">
                Filled in from your placement drive countdown on the dashboard ({driveDays} days).
              </p>
            )}
          </div>
          <div>
            <label htmlFor="plan-hours" className="block text-xs text-slate-400 mb-1">
              How many hours can you study each day?
            </label>
            <select id="plan-hours" value={hours} onChange={(e) => setHours(e.target.value)} className={inputCls}>
              <option value={1}>1 hour</option>
              <option value={2}>2 hours</option>
              <option value={3}>3 hours</option>
              <option value={4}>4 hours</option>
            </select>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 text-sm cursor-pointer transition-colors duration-200"
          >
            <Target className="h-4 w-4" aria-hidden="true" />
            Create plan
          </button>
        </form>
      ) : (
        <>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-300">
                {config.days} days, {config.hours} {config.hours === 1 ? 'hour' : 'hours'} a day, started {formatDate(config.start)}
              </p>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Start a new plan
              </button>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-400">Progress</span>
                <span className="text-slate-200 tabular-nums">{doneTasks} of {totalTasks} tasks ({percent}%)</span>
              </div>
              <div
                className="h-2.5 w-full rounded-full bg-slate-950 border border-slate-800 overflow-hidden"
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Plan progress"
              >
                <div className="h-full rounded-full bg-blue-500 transition-[width] duration-300" style={{ width: `${percent}%` }} />
              </div>
            </div>
          </div>

          <section aria-labelledby="today-h" className="rounded-2xl border border-blue-500/30 bg-slate-900/90 p-6">
            <h2 id="today-h" className="text-sm font-semibold text-white mb-1">Today</h2>
            {todayEntry ? (
              <>
                <p className="text-xs text-slate-400 mb-2">Day {todayEntry.day} of {plan.length}</p>
                <ul className="divide-y divide-slate-800/70">
                  {todayEntry.tasks.map(renderTask)}
                </ul>
              </>
            ) : (
              <p className="text-sm text-slate-300">
                {notStarted
                  ? `Your plan starts on ${formatDate(plan[0].date)}.`
                  : 'Your plan has finished. Start a new one to keep going.'}
              </p>
            )}
          </section>

          <section aria-labelledby="all-h" className="space-y-3">
            <h2 id="all-h" className="text-sm font-semibold text-white">Full plan</h2>
            {weeks.map((week, wi) => {
              const weekDone = week.reduce((n, d) => n + d.tasks.filter((t) => done[`${config.start}:${t.id}`]).length, 0);
              const weekTotal = week.reduce((n, d) => n + d.tasks.length, 0);
              return (
                <details
                  key={wi}
                  open={wi === currentWeek}
                  className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4"
                >
                  <summary className="cursor-pointer text-sm font-semibold text-white flex items-center justify-between">
                    <span>Week {wi + 1}</span>
                    <span className="text-xs font-normal text-slate-400 tabular-nums">{weekDone} of {weekTotal} done</span>
                  </summary>
                  <div className="mt-3 space-y-4">
                    {week.map((d) => (
                      <div key={d.day}>
                        <p className="text-xs text-slate-400">Day {d.day} · {formatDate(d.date)}</p>
                        <ul className="divide-y divide-slate-800/70">
                          {d.tasks.map(renderTask)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              );
            })}
          </section>
        </>
      )}
    </div>
  );
};

export default StudyPlanner;
