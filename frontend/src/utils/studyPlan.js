// Builds a day-by-day study plan. Pure functions, no browser APIs, so it is easy to test.

import { STUDY_TOPICS } from '../data/studyTopics.js';

export const MIN_DAYS = 7;
export const MAX_DAYS = 90;
export const DEFAULT_DAYS = 30;

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

export const toDateKey = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const addDays = (date, n) => {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() + n);
  return copy;
};

/* Days from today until a YYYY-MM-DD date. Null if missing, invalid or in the past. */
export const daysUntil = (dateKey, today = new Date()) => {
  if (!dateKey) return null;
  const target = new Date(`${dateKey}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diff = Math.round((target - start) / 86400000);
  return diff > 0 ? diff : null;
};

/*
 * Each day has `hours` one-hour tasks, filled in this order:
 *   1. Concept day (even days): read the next Learn topic. Practice day (odd days): coding problems on it.
 *   2. Aptitude practice.
 *   3. Interview questions, or a resume update once a week.
 *   4. Revision of earlier notes.
 * The last two days are revision only.
 */
export const generatePlan = ({ days, hours, startDate }) => {
  const total = clamp(Math.round(days) || DEFAULT_DAYS, MIN_DAYS, MAX_DAYS);
  const perDay = clamp(Math.round(hours) || 2, 1, 4);
  const start = startDate || new Date();
  const plan = [];

  for (let d = 0; d < total; d += 1) {
    const topic = STUDY_TOPICS[Math.floor(d / 2) % STUDY_TOPICS.length];
    const isRevisionDay = d >= total - 2;
    const tasks = [];

    const push = (kind, label, path) => tasks.push({ id: `${d}-${tasks.length}`, kind, label, path });

    if (isRevisionDay) {
      push('revise', 'Revise all Learn topics you marked as read', '/learn');
      if (perDay >= 2) push('aptitude', 'Take a full aptitude test under time limit', '/aptitude');
      if (perDay >= 3) push('interview', 'Practise your weakest interview questions out loud', '/interview');
      if (perDay >= 4) push('coding', 'Re-solve two coding problems you got wrong', '/coding');
    } else {
      if (d % 2 === 0) {
        push('learn', `Learn: ${topic.title}`, `/learn?topic=${topic.id}`);
      } else {
        push('coding', `Solve coding problems on ${topic.title}`, '/coding');
      }
      if (perDay >= 2) push('aptitude', 'Aptitude practice: one test or 20 questions', '/aptitude');
      if (perDay >= 3) {
        if (d % 7 === 6) push('resume', 'Update your resume and run the ATS check', '/resume');
        else push('interview', 'Practise three interview questions out loud', '/interview');
      }
      if (perDay >= 4) push('revise', 'Revise the notes from the last two days', '/learn');
    }

    plan.push({ day: d + 1, date: toDateKey(addDays(start, d)), tasks });
  }
  return plan;
};
