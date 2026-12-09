import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export const Select = ({
  label,
  error,
  options = [],
  value,
  onChange,
  name,
  id,
  size = 'md',
  align = 'left',
  placement = 'auto',
  className = '',
  triggerClassName = '',
  ariaLabel,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(placement === 'top');
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next && placement === 'auto' && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const estimatedMenuHeight = Math.min(options.length * 38 + 16, 250);
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        setOpenUpward(spaceBelow < estimatedMenuHeight && spaceAbove > spaceBelow);
      } else if (next) {
        setOpenUpward(placement === 'top');
      }
      return next;
    });
  };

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

  const handleSelect = (optionValue) => {
    setIsOpen(false);
    if (optionValue === value) return;
    if (onChange) {
      onChange({ target: { name, value: optionValue } });
    }
  };

  const sizeClasses =
    size === 'sm'
      ? 'px-3 py-1.5 text-xs rounded-xl gap-2'
      : 'px-3.5 py-2.5 text-sm rounded-xl gap-2.5';

  return (
    <div ref={containerRef} className={`relative ${label ? 'space-y-1.5' : ''} ${className}`}>
      {label && (
        <label
          htmlFor={id || name}
          className="block text-xs font-medium uppercase tracking-wider text-slate-400"
        >
          {label}
        </label>
      )}

      <button
        type="button"
        id={id || name}
        aria-label={ariaLabel || label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={handleToggle}
        className={`flex w-full items-center justify-between border bg-slate-900/90 font-medium text-slate-100 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${sizeClasses} ${
          error
            ? 'border-rose-500/60'
            : isOpen
            ? 'border-indigo-500/70 ring-2 ring-indigo-500/30'
            : 'border-slate-800 hover:border-slate-700 hover:bg-slate-900'
        } ${triggerClassName}`}
      >
        <span className="flex items-center gap-2 truncate">
          {selectedOption?.dotClass && (
            <span className={`h-2 w-2 shrink-0 rounded-full ${selectedOption.dotClass}`} />
          )}
          <span className="truncate">{selectedOption?.label}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-indigo-400' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className={`absolute z-50 min-w-full w-max max-w-xs max-h-60 overflow-y-auto rounded-xl border border-slate-800/90 bg-slate-900/95 p-1.5 shadow-2xl shadow-black/70 backdrop-blur-xl ${
            openUpward ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          } ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(opt.value)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-500/15 text-indigo-200 font-medium'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  {opt.dotClass && (
                    <span className={`h-2 w-2 shrink-0 rounded-full ${opt.dotClass}`} />
                  )}
                  <span className="truncate">{opt.label}</span>
                </span>
                {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-indigo-400" />}
              </button>
            );
          })}
        </div>
      )}

      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
};
