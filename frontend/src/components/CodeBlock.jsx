import React, { useMemo, useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';
import { highlightPython } from '../utils/highlightPython';

const COLORS = {
  keyword: 'text-blue-400',
  builtin: 'text-amber-400',
  string: 'text-emerald-400',
  number: 'text-amber-400',
  comment: 'text-slate-500',
  plain: 'text-slate-200',
};

/* Code with line numbers, simple syntax colours and a Copy button. */
const CodeBlock = ({ code, lang = 'Python', label }) => {
  const lines = useMemo(() => highlightPython(code), [code]);
  const [status, setStatus] = useState('idle'); // idle | copied | failed

  useEffect(() => {
    if (status === 'idle') return undefined;
    const t = setTimeout(() => setStatus('idle'), 2500);
    return () => clearTimeout(t);
  }, [status]);

  const fallbackCopy = () => {
    // Older or restricted browsers: copy through a temporary, off-screen textarea.
    const area = document.createElement('textarea');
    area.value = code;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  };

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(code);
      ok = true;
    } catch {
      ok = fallbackCopy();
    }
    setStatus(ok ? 'copied' : 'failed');
  };

  return (
    <figure className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
      <figcaption className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
        <span className="text-xs text-slate-400">{label || lang}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-slate-300 hover:bg-slate-800/60 cursor-pointer transition-colors duration-200"
        >
          {status === 'copied' ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span aria-live="polite" className={status === 'failed' ? 'text-rose-400' : undefined}>
            {status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed, select the text' : 'Copy'}
          </span>
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 text-xs leading-6">
        <code>
          {lines.map((tokens, i) => (
            <div key={i} className="flex">
              <span aria-hidden="true" className="w-8 shrink-0 select-none pr-3 text-right text-slate-600 tabular-nums">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {tokens.length === 0 ? ' ' : tokens.map((tok, j) => (
                  <span key={j} className={COLORS[tok.type]}>{tok.text}</span>
                ))}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </figure>
  );
};

export default CodeBlock;
