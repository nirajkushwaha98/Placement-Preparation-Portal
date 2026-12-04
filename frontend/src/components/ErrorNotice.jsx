import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

/* Shown when data could not be loaded, so a server problem is never
   mistaken for "you have no data". */
const ErrorNotice = ({ title = 'Could not load this data', message, onRetry }) => (
  <div
    role="alert"
    className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4"
  >
    <AlertTriangle className="h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="text-xs text-slate-300 mt-0.5">
        {message || 'The server did not respond. Check your connection and try again.'}
      </p>
    </div>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/10 cursor-pointer transition-colors duration-200"
      >
        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
        Try again
      </button>
    )}
  </div>
);

export default ErrorNotice;
