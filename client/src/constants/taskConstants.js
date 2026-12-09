export const TASK_STATUSES = [
  {
    value: 'todo',
    label: 'To Do',
    badgeClass: 'bg-slate-800 text-slate-300 border-slate-700/80',
    dotClass: 'bg-slate-400',
  },
  {
    value: 'in_progress',
    label: 'In Progress',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    dotClass: 'bg-indigo-400',
  },
  {
    value: 'in_review',
    label: 'In Review',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    dotClass: 'bg-amber-400',
  },
  {
    value: 'completed',
    label: 'Completed',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    dotClass: 'bg-emerald-400',
  },
];

export const TASK_PRIORITIES = [
  {
    value: 'low',
    label: 'Low',
    badgeClass: 'bg-slate-800/80 text-slate-400 border-slate-700',
    dotClass: 'bg-slate-400',
  },
  {
    value: 'medium',
    label: 'Medium',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    dotClass: 'bg-sky-400',
  },
  {
    value: 'high',
    label: 'High',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    dotClass: 'bg-orange-400',
  },
  {
    value: 'urgent',
    label: 'Urgent',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    dotClass: 'bg-rose-400',
  },
];

export const TASK_CATEGORIES = [
  'General',
  'Engineering',
  'Design',
  'Product',
  'Marketing',
  'Operations',
];

export const getStatusMeta = (status) =>
  TASK_STATUSES.find((item) => item.value === status) || TASK_STATUSES[0];

export const getPriorityMeta = (priority) =>
  TASK_PRIORITIES.find((item) => item.value === priority) || TASK_PRIORITIES[1];
