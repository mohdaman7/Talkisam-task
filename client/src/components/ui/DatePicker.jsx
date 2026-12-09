import { useEffect, useRef, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { addDays, format, isValid, parseISO, startOfToday } from 'date-fns';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';

export const DatePicker = ({
  label,
  value,
  onChange,
  name = 'dueDate',
  placeholder = 'Select due date',
  disablePast = true,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const parsedDate = value ? parseISO(value) : undefined;
  const selectedDate = parsedDate && isValid(parsedDate) ? parsedDate : undefined;

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const emitChange = (date) => {
    const formatted = date ? format(date, 'yyyy-MM-dd') : '';
    if (onChange) {
      onChange({ target: { name, value: formatted } });
    }
    setIsOpen(false);
  };

  const presets = [
    { label: 'Today', date: new Date() },
    { label: 'Tomorrow', date: addDays(new Date(), 1) },
    { label: 'Next Week', date: addDays(new Date(), 7) },
  ];

  return (
    <div ref={containerRef} className="relative space-y-1.5">
      {label && (
        <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
          {label}
        </label>
      )}

      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className={`flex w-full items-center justify-between rounded-xl border bg-slate-900/90 px-3.5 py-2.5 text-sm transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
            error
              ? 'border-rose-500/60'
              : isOpen
              ? 'border-indigo-500/70 ring-2 ring-indigo-500/30'
              : 'border-slate-800 hover:border-slate-700 hover:bg-slate-900'
          }`}
        >
          <span className="flex items-center gap-2.5 truncate">
            <CalendarIcon className="h-4 w-4 shrink-0 text-indigo-400" />
            <span className={selectedDate ? 'font-medium text-slate-100' : 'text-slate-500'}>
              {selectedDate ? format(selectedDate, 'MMM d, yyyy') : placeholder}
            </span>
          </span>

          {selectedDate && (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                emitChange(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.stopPropagation();
                  emitChange(null);
                }
              }}
              className="rounded-md p-0.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
              aria-label="Clear date"
            >
              <X className="h-3.5 w-3.5" />
            </span>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 bottom-full z-50 mb-2 w-[310px] rounded-2xl border border-slate-800/90 bg-slate-900/95 p-3.5 shadow-2xl shadow-black/75 backdrop-blur-xl">
          {/* Quick-pick presets */}
          <div className="mb-3 flex items-center gap-1.5 border-b border-slate-800/80 pb-3">
            {presets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => emitChange(preset.date)}
                className="flex-1 rounded-lg border border-slate-800 bg-slate-950/70 px-2 py-1.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/15 hover:text-indigo-200 cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={(day) => emitChange(day || null)}
            disabled={disablePast ? { before: startOfToday() } : undefined}
            showOutsideDays
            components={{
              Chevron: ({ orientation }) =>
                orientation === 'left' ? (
                  <ChevronLeft className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                ),
            }}
            classNames={{
              root: 'w-full select-none',
              months: 'relative flex flex-col',
              month: 'w-full space-y-3',
              month_caption: 'flex items-center justify-between px-1 h-8',
              caption_label: 'text-sm font-semibold text-slate-100',
              nav: 'flex items-center gap-1',
              button_previous:
                'inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer',
              button_next:
                'inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer',
              month_grid: 'w-full border-collapse',
              weekdays: 'grid grid-cols-7 mb-1',
              weekday:
                'text-center text-[11px] font-medium uppercase tracking-wider text-slate-500 py-1',
              week: 'grid grid-cols-7 mt-0.5',
              day: 'flex items-center justify-center p-0.5 text-center',
              day_button:
                'inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium text-slate-200 transition-all hover:bg-slate-800 hover:text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/50',
              selected:
                '[&>button]:bg-gradient-to-br [&>button]:from-indigo-500 [&>button]:to-violet-600 [&>button]:text-white [&>button]:font-semibold [&>button]:shadow-md [&>button]:shadow-indigo-500/30',
              today:
                '[&>button]:border [&>button]:border-indigo-500/50 [&>button]:text-indigo-300',
              outside: '[&>button]:text-slate-600 [&>button]:hover:text-slate-400',
              disabled: '[&>button]:opacity-25 [&>button]:pointer-events-none [&>button]:cursor-not-allowed',
            }}
          />
        </div>
      )}

      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
};
