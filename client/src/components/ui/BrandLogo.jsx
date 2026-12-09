export const BrandLogo = ({ size = 'md', showWordmark = true, className = '' }) => {
  const sizes = {
    sm: { box: 'h-8 w-8', text: 'text-lg' },
    md: { box: 'h-10 w-10', text: 'text-xl' },
    lg: { box: 'h-11 w-11', text: 'text-2xl' },
  };

  const current = sizes[size] || sizes.md;

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${current.box} shrink-0 drop-shadow-[0_6px_16px_rgba(99,102,241,0.35)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="taskflowLogoGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="55%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="taskflowAccent" x1="12" y1="12" x2="30" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E0E7FF" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#taskflowLogoGrad)" />
        <rect
          x="0.75"
          y="0.75"
          width="38.5"
          height="38.5"
          rx="10.25"
          stroke="white"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
        {/* Top flow bar */}
        <rect x="10" y="11" width="12" height="3.2" rx="1.6" fill="white" fillOpacity="0.85" />
        {/* Middle flow bar */}
        <rect x="10" y="17.4" width="8" height="3.2" rx="1.6" fill="white" fillOpacity="0.6" />
        {/* Precision checkmark */}
        <path
          d="M15.5 24.5L19.5 28.5L29.5 17.5"
          stroke="url(#taskflowAccent)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <span className={`${current.text} font-bold tracking-tight text-white`}>
          TaskFlow
        </span>
      )}
    </div>
  );
};
