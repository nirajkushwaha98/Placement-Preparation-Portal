import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, XCircle, RotateCcw, HelpCircle } from 'lucide-react';

/* A short multiple-choice check. Parent passes key={topicId} so state resets per topic. */
const QuickCheck = ({ questions, onComplete }) => {
  const [picked, setPicked] = useState({});

  const answered = Object.keys(picked).length;
  const correct = questions.filter((q, i) => picked[i] === q.answer).length;
  const finished = answered === questions.length;

  const choose = (qi, oi) =>
    setPicked((p) => (p[qi] !== undefined ? p : { ...p, [qi]: oi }));

  // Report the score once all questions are answered (and again after "Try again").
  const callback = useRef(onComplete);
  useEffect(() => {
    callback.current = onComplete;
  });
  useEffect(() => {
    if (finished) callback.current?.(correct, questions.length);
  }, [finished, correct, questions.length]);

  return (
    <div className="space-y-5">
      {questions.map((q, qi) => {
        const chosen = picked[qi];
        const isAnswered = chosen !== undefined;
        return (
          <fieldset key={q.q} className="space-y-2">
            <legend className="text-sm font-semibold text-white mb-2">
              {qi + 1}. {q.q}
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="radiogroup" aria-label={q.q}>
              {q.options.map((opt, oi) => {
                const isRight = oi === q.answer;
                const isChosen = chosen === oi;
                let style = 'border-slate-700 text-slate-200 hover:bg-slate-800/60 cursor-pointer';
                if (isAnswered) {
                  if (isRight) style = 'border-emerald-500/50 bg-emerald-500/10 text-slate-100';
                  else if (isChosen) style = 'border-rose-500/50 bg-rose-500/10 text-slate-100';
                  else style = 'border-slate-800 text-slate-400';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={isChosen}
                    disabled={isAnswered}
                    onClick={() => choose(qi, oi)}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors duration-200 ${style}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && isRight && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-400 shrink-0">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Correct
                      </span>
                    )}
                    {isAnswered && isChosen && !isRight && (
                      <span className="inline-flex items-center gap-1 text-xs text-rose-400 shrink-0">
                        <XCircle className="h-4 w-4" aria-hidden="true" /> Not quite
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {isAnswered && (
              <p className="text-xs text-slate-300 leading-relaxed" role="status">
                {q.why}
              </p>
            )}
          </fieldset>
        );
      })}

      {finished && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4">
          <p className="text-sm text-white flex items-center gap-2" role="status">
            <HelpCircle className="h-4 w-4 text-blue-400" aria-hidden="true" />
            You got {correct} of {questions.length} right
            {correct === questions.length ? '. Well done.' : '. Read the notes again and retry.'}
          </p>
          <button
            type="button"
            onClick={() => setPicked({})}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800/60 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Try again
          </button>
        </div>
      )}
    </div>
  );
};

export default QuickCheck;
