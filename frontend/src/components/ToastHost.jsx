import React, { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

/* Listens for "api-error" events from the API layer and shows the message. */
const ToastHost = () => {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const onError = (e) => setToast({ id: Date.now(), message: e.detail?.message || 'Something went wrong.' });
    window.addEventListener('api-error', onError);
    return () => window.removeEventListener('api-error', onError);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  if (!toast) return null;

  return (
    <div
      role="alert"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-sm z-50 flex items-start gap-3 rounded-xl border border-rose-500/40 bg-slate-900 p-4 shadow-lg"
    >
      <AlertTriangle className="h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
      <p className="flex-1 text-sm text-slate-200">{toast.message}</p>
      <button
        type="button"
        onClick={() => setToast(null)}
        aria-label="Dismiss message"
        className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
};

export default ToastHost;
