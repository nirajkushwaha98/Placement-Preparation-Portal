import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  BookOpen, Search, CheckCircle2, Circle, ChevronLeft, ChevronRight, Lightbulb, Code2,
  ArrowRight, Clock, ListChecks, HelpCircle,
} from 'lucide-react';
import { STUDY_TOPICS } from '../../data/studyTopics';
import { STUDY_QUIZ } from '../../data/studyQuiz';
import { DIAGRAMS } from '../../components/StudyDiagrams';
import CodeBlock from '../../components/CodeBlock';
import QuickCheck from '../../components/QuickCheck';

const READ_KEY = 'ppp-study-read';
const QUIZ_KEY = 'ppp-study-quiz';

const load = (key, fallback) => {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || 'null');
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: progress lasts for this session only */
  }
};

const LEVEL_STYLE = {
  Basics: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  Core: 'text-blue-400 bg-blue-500/10 border-blue-500/25',
  Advanced: 'text-amber-400 bg-amber-500/10 border-amber-500/25',
};

/* Colours a complexity cell like O(n) by how costly it is. Other cells stay plain. */
const complexityTone = (cell) => {
  if (!/^O\(.{1,12}\)$/.test(cell)) return null;
  if (/2\^n|n!/.test(cell)) return 'text-rose-400 bg-rose-500/10 border-rose-500/25';
  if (/n\^2/.test(cell)) return 'text-amber-400 bg-amber-500/10 border-amber-500/25';
  return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25';
};

const readingMinutes = (t) => {
  const text = [t.simple, t.summary, ...t.points, ...t.tips, ...t.terms.flat()].join(' ');
  return Math.max(2, Math.ceil(text.split(/\s+/).length / 120));
};

const ProgressRing = ({ done, total }) => {
  const r = 26;
  const c = 2 * Math.PI * r;
  const pct = total ? done / total : 0;
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label={`${done} of ${total} topics read`}>
      <circle cx="32" cy="32" r={r} fill="none" strokeWidth="6" className="stroke-slate-800" />
      <circle
        cx="32" cy="32" r={r} fill="none" strokeWidth="6" strokeLinecap="round"
        className="stroke-blue-500 transition-[stroke-dashoffset] duration-500"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct)}
        transform="rotate(-90 32 32)"
      />
      <text x="32" y="37" textAnchor="middle" fontSize="15" fontWeight="600" className="fill-slate-200 tabular-nums">
        {done}/{total}
      </text>
    </svg>
  );
};

const Card = ({ id, title, icon: Icon, children }) => (
  <section aria-labelledby={id} className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
    <h3 id={id} className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
      {Icon && <Icon className="h-4 w-4 text-blue-400" aria-hidden="true" />}
      {title}
    </h3>
    {children}
  </section>
);

const StudyNotes = () => {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [read, setRead] = useState(() => load(READ_KEY, []));
  const [quiz, setQuiz] = useState(() => load(QUIZ_KEY, {}));

  useEffect(() => save(READ_KEY, read), [read]);
  useEffect(() => save(QUIZ_KEY, quiz), [quiz]);

  const index = Math.max(0, STUDY_TOPICS.findIndex((t) => t.id === params.get('topic')));
  const topic = STUDY_TOPICS[index];
  const Diagram = DIAGRAMS[topic.diagram];
  const isRead = read.includes(topic.id);
  const readCount = STUDY_TOPICS.filter((t) => read.includes(t.id)).length;
  const nextUnread = STUDY_TOPICS.find((t) => !read.includes(t.id));

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STUDY_TOPICS;
    return STUDY_TOPICS.filter((t) => `${t.title} ${t.summary}`.toLowerCase().includes(q));
  }, [query]);

  const open = (id) => {
    setParams({ topic: id });
    window.scrollTo({ top: 0 });
  };

  const toggleRead = () =>
    setRead((prev) => (prev.includes(topic.id) ? prev.filter((x) => x !== topic.id) : [...prev, topic.id]));

  const prev = STUDY_TOPICS[index - 1];
  const next = STUDY_TOPICS[index + 1];

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header with overall progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold text-white tracking-tight flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-blue-400" aria-hidden="true" />
            Learn
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-xl">
            Short notes in simple words, each with a diagram, a worked example and a quick check.
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <ProgressRing done={readCount} total={STUDY_TOPICS.length} />
          <div>
            <p className="text-xs text-slate-400">
              {readCount === STUDY_TOPICS.length ? 'All topics read' : `${STUDY_TOPICS.length - readCount} topics to go`}
            </p>
            <button
              type="button"
              onClick={() => open((nextUnread || STUDY_TOPICS[0]).id)}
              className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 text-sm cursor-pointer transition-colors duration-200"
            >
              {nextUnread ? (readCount === 0 ? 'Start learning' : 'Continue') : 'Review from the start'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-6 items-start">
        {/* Topic list */}
        <nav aria-label="Topics" className="lg:sticky lg:top-20 space-y-3">
          <div className="relative">
            <label htmlFor="topic-search" className="sr-only">Search topics</label>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" aria-hidden="true" />
            <input
              id="topic-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 pl-9 pr-3 py-2 text-sm text-white"
            />
          </div>
          <ul className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-1">
            {visible.map((t) => {
              const active = t.id === topic.id;
              const done = read.includes(t.id);
              const score = quiz[t.id];
              const num = STUDY_TOPICS.indexOf(t) + 1;
              return (
                <li key={t.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => open(t.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left cursor-pointer transition-colors duration-200 ${
                      active
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs tabular-nums ${
                        active ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {num}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm whitespace-nowrap lg:whitespace-normal">{t.title}</span>
                      <span className={`block text-xs ${active ? 'text-white/80' : 'text-slate-400'}`}>
                        {t.level}{score ? ` · Quiz ${score.score}/${score.total}` : ''}
                      </span>
                    </span>
                    {done ? (
                      <CheckCircle2 className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-emerald-400'}`} aria-label="Read" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 opacity-40" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
            {visible.length === 0 && (
              <li className="text-xs text-slate-400 px-1">No topic matches that search.</li>
            )}
          </ul>
        </nav>

        {/* Article */}
        <article className="min-w-0 space-y-6">
          <header className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`rounded-full border px-2.5 py-0.5 ${LEVEL_STYLE[topic.level]}`}>{topic.level}</span>
              <span className="text-slate-400">Topic {index + 1} of {STUDY_TOPICS.length}</span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                About {readingMinutes(topic)} min
              </span>
            </div>
            <h2 className="text-3xl font-semibold text-white mt-3 tracking-tight">{topic.title}</h2>
            <div className="mt-4 rounded-xl border-l-4 border-blue-500 bg-blue-500/10 p-4 max-w-3xl">
              <p className="text-xs font-semibold text-blue-400 mb-1">In simple words</p>
              <p className="text-base text-white leading-relaxed">{topic.simple}</p>
            </div>
            <p className="text-sm text-slate-300 mt-4 leading-relaxed max-w-3xl">{topic.summary}</p>
          </header>

          <Card id="terms-h" title="Key words">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topic.terms.map(([term, meaning]) => (
                <div key={term} className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <dt className="text-sm font-semibold text-white">{term}</dt>
                  <dd className="text-sm text-slate-300 leading-relaxed mt-0.5">{meaning}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card id="diagram-h" title="Diagram">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <Diagram />
            </div>
          </Card>

          <Card id="theory-h" title="Key ideas">
            <ol className="space-y-3">
              {topic.points.map((p, i) => (
                <li key={p} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/10 border border-blue-500/25 text-xs text-blue-400 tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{p}</span>
                </li>
              ))}
            </ol>
          </Card>

          <Card id="example-h" title={`Example in ${topic.code.lang}`} icon={Code2}>
            <CodeBlock code={topic.code.text} lang={topic.code.lang} />
            <p className="text-xs text-slate-400 mt-4 mb-1.5">Output</p>
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs leading-6 text-slate-200">
              <code>{topic.code.output}</code>
            </pre>
          </Card>

          <Card id="cost-h" title="Complexity">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    {topic.tableHead.map((h) => (
                      <th key={h} scope="col" className="text-left text-xs font-semibold text-slate-400 py-2 pr-4 border-b border-slate-800">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {topic.table.map((row) => (
                    <tr key={row.join('|')} className="border-b border-slate-800/70 last:border-0">
                      {row.map((cell, i) => {
                        const tone = complexityTone(cell);
                        return (
                          <td key={i} className={`py-2.5 pr-4 ${i === 0 ? 'text-slate-200' : 'text-slate-300'}`}>
                            {tone ? (
                              <span className={`inline-block rounded-md border px-2 py-0.5 text-xs tabular-nums ${tone}`}>{cell}</span>
                            ) : (
                              cell
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card id="tips-h" title="Interview tips" icon={Lightbulb}>
            <ul className="space-y-2.5">
              {topic.tips.map((tip) => (
                <li key={tip} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                  <ListChecks className="h-4 w-4 mt-0.5 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card id="quiz-h" title="Quick check" icon={HelpCircle}>
            <QuickCheck
              key={topic.id}
              questions={STUDY_QUIZ[topic.id]}
              onComplete={(score, total) => setQuiz((q) => ({ ...q, [topic.id]: { score, total } }))}
            />
          </Card>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleRead}
              aria-pressed={isRead}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm cursor-pointer transition-colors duration-200 ${
                isRead
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                  : 'border-slate-700 text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {isRead ? 'Marked as read' : 'Mark as read'}
            </button>
            <Link
              to="/coding"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 text-sm transition-colors duration-200"
            >
              Practice coding problems
            </Link>
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                disabled={!prev}
                onClick={() => prev && open(prev.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={!next}
                onClick={() => next && open(next.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default StudyNotes;
