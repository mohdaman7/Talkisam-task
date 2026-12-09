import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

const ToastContext = createContext(null);

const TOAST_CONFIG = {
  success: {
    defaultTitle: 'Success',
    container: 'border-emerald-500/25 shadow-emerald-950/40',
    iconWrap: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
    progress: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    icon: CheckCircle2,
  },
  error: {
    defaultTitle: 'Something went wrong',
    container: 'border-rose-500/30 shadow-rose-950/40',
    iconWrap: 'bg-rose-500/15 border-rose-500/30 text-rose-400',
    progress: 'bg-gradient-to-r from-rose-500 to-pink-500',
    icon: AlertCircle,
  },
  warning: {
    defaultTitle: 'Attention',
    container: 'border-amber-500/25 shadow-amber-950/40',
    iconWrap: 'bg-amber-500/15 border-amber-500/30 text-amber-400',
    progress: 'bg-gradient-to-r from-amber-500 to-orange-400',
    icon: AlertTriangle,
  },
  info: {
    defaultTitle: 'Update',
    container: 'border-indigo-500/25 shadow-indigo-950/40',
    iconWrap: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400',
    progress: 'bg-gradient-to-r from-indigo-500 to-violet-500',
    icon: Info,
  },
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'info', options = {}) => {
      const duration = options.duration ?? 3800;
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      setToasts((prev) => [
        ...prev.slice(-3),
        {
          id,
          message,
          type,
          title: options.title,
          duration,
        },
      ]);

      setTimeout(() => removeToast(id), duration);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[60] flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((toast) => {
          const cfg = TOAST_CONFIG[toast.type] || TOAST_CONFIG.info;
          const Icon = cfg.icon;
          const title = toast.title || cfg.defaultTitle;

          return (
            <div
              key={toast.id}
              role="status"
              className={`pointer-events-auto relative overflow-hidden rounded-2xl border bg-slate-900/95 p-3.5 shadow-2xl shadow-black/60 backdrop-blur-xl animate-toast-enter ${cfg.container}`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${cfg.iconWrap}`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-xs font-semibold tracking-wide text-white">
                    {title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300 leading-relaxed break-words">
                    {toast.message}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors cursor-pointer"
                  aria-label="Dismiss notification"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Animated auto-dismiss progress bar */}
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-800/70">
                <div
                  className={`h-full w-full animate-toast-progress ${cfg.progress}`}
                  style={{ animationDuration: `${toast.duration}ms` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
};
