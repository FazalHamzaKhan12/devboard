// TaskOps geometric checkmark emblem + wordmark.

export function Logo({ compact = false, iconOnly = false }) {
  const iconSize = compact ? 26 : 36;
  const wordmarkSize = compact ? 15 : 20;
  const inner = (
    <svg width={iconSize} height={iconSize} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="taskops-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#taskops-logo-grad)" />
      <path
        d="M9.5 16.5L14 21L22.5 11.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  if (iconOnly) return inner;
  return (
    <div className="inline-flex items-center gap-2">
      {inner}
      <span
        style={{ fontSize: wordmarkSize, letterSpacing: '-0.4px' }}
        className="font-bold leading-none"
      >
        <span className="text-ink-950 dark:text-white">Task</span>
        <span className="text-accent">Ops</span>
      </span>
    </div>
  );
}
