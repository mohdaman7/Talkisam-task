import { Search, LayoutGrid, Kanban } from 'lucide-react';
import { TASK_PRIORITIES, TASK_STATUSES } from '../../constants/taskConstants';
import { Select } from '../ui/Select';

export const TaskFilters = ({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  viewMode,
  onViewModeChange,
}) => {
  const statusTabs = [{ value: 'all', label: 'All Tasks' }, ...TASK_STATUSES];

  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    ...TASK_PRIORITIES.map((p) => ({
      value: p.value,
      label: `${p.label} Priority`,
      dotClass: p.dotClass,
    })),
  ];

  return (
    <div className="relative z-20 flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks by title, description, or category..."
            className="w-full rounded-xl border border-slate-800 bg-slate-950/70 py-2 pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        {/* Right controls: priority + view mode */}
        <div className="flex items-center gap-3">
          <Select
            size="sm"
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value)}
            options={priorityOptions}
            ariaLabel="Filter by priority"
            className="min-w-[155px]"
            triggerClassName="bg-slate-950/70 py-2"
          />

          <div className="inline-flex rounded-xl border border-slate-800 bg-slate-950/70 p-1">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('board')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'board'
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Kanban className="h-3.5 w-3.5" />
              Board
            </button>
          </div>
        </div>
      </div>

      {/* Status tabs */}
      {viewMode === 'grid' && (
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-800/70 pt-3">
          {statusTabs.map((tab) => {
            const active = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => onStatusChange(tab.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                    : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
