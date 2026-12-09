import { Loader2 } from 'lucide-react';

export const Spinner = ({ fullScreen = false, label = 'Loading...' }) => {
  if (fullScreen) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        <p className="text-sm text-slate-400">{label}</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12 gap-2.5 text-slate-400">
      <Loader2 className="h-5 w-5 animate-spin text-indigo-500" />
      <span className="text-sm">{label}</span>
    </div>
  );
};
