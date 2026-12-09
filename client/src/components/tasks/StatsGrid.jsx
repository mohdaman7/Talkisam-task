import { ListTodo, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

export const StatsGrid = ({ stats }) => {
  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const cards = [
    {
      label: 'Total Tasks',
      value: stats.total,
      subtext: `${completionRate}% completion rate`,
      icon: ListTodo,
      iconBg: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/25',
    },
    {
      label: 'In Progress',
      value: stats.in_progress + stats.in_review,
      subtext: `${stats.in_review} awaiting review`,
      icon: Clock,
      iconBg: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    },
    {
      label: 'Completed',
      value: stats.completed,
      subtext: `${stats.todo} remaining in To Do`,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    },
    {
      label: 'Overdue',
      value: stats.overdue,
      subtext: stats.overdue > 0 ? 'Needs immediate attention' : 'All tasks on schedule',
      icon: AlertTriangle,
      iconBg:
        stats.overdue > 0
          ? 'bg-rose-500/15 text-rose-400 border-rose-500/25'
          : 'bg-slate-800 text-slate-400 border-slate-700',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-sm transition-colors hover:border-slate-700/80"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  {card.label}
                </span>
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border ${card.iconBg}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight text-white">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-slate-400">{card.subtext}</p>
            </div>
          );
        })}
      </div>

      {/* Subtle workspace progress bar */}
      <div className="rounded-xl border border-slate-800/70 bg-slate-900/40 px-4 py-3 flex items-center gap-4">
        <span className="text-xs font-medium text-slate-400 shrink-0">
          Overall Progress
        </span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-slate-200 tabular-nums">
          {completionRate}%
        </span>
      </div>
    </div>
  );
};
