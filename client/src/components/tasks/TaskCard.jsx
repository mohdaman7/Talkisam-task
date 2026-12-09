import { Calendar, CheckCircle2, Pencil, Trash2, Tag } from 'lucide-react';
import {
  TASK_STATUSES,
  getPriorityMeta,
} from '../../constants/taskConstants';
import { Badge } from '../ui/Badge';
import { Select } from '../ui/Select';

const CARD_STATUS_STYLES = {
  completed:
    'border-emerald-500/25 bg-gradient-to-br from-emerald-950/25 via-slate-900/75 to-slate-900/85 opacity-85 hover:opacity-100 hover:border-emerald-500/45',
  in_progress:
    'border-indigo-500/25 bg-slate-900/75 hover:border-indigo-500/50 hover:bg-slate-900/95',
  in_review:
    'border-amber-500/25 bg-slate-900/75 hover:border-amber-500/45 hover:bg-slate-900/95',
  todo:
    'border-slate-800/80 bg-slate-900/70 hover:border-indigo-500/40 hover:bg-slate-900/90',
};

const STATUS_TRIGGER_STYLES = {
  completed: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:border-emerald-500/50',
  in_progress: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200 hover:border-indigo-500/50',
  in_review: 'bg-amber-500/10 border-amber-500/30 text-amber-200 hover:border-amber-500/50',
  todo: 'bg-slate-950/80 border-slate-800 text-slate-200',
};

export const TaskCard = ({ task, onStatusChange, onEdit, onDelete }) => {
  const priorityMeta = getPriorityMeta(task.priority);
  const isCompleted = task.status === 'completed';

  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    !isCompleted;

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border p-5 shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 ${
        CARD_STATUS_STYLES[task.status] || CARD_STATUS_STYLES.todo
      }`}
    >
      <div>
        {/* Top badges & actions */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {isCompleted ? (
              <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30">
                <CheckCircle2 className="h-3 w-3" />
                Done
              </Badge>
            ) : (
              <Badge className={priorityMeta.badgeClass}>{priorityMeta.label}</Badge>
            )}

            {task.category && (
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-950/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-400">
                <Tag className="h-3 w-3 text-slate-500" />
                {task.category}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={() => onEdit(task)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-indigo-300 transition-colors cursor-pointer"
              title="Edit task"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(task)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors cursor-pointer"
              title="Delete task"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <h3
          className={`mt-3 text-base font-semibold leading-snug ${
            isCompleted ? 'text-slate-300' : 'text-slate-100'
          }`}
        >
          {task.title}
        </h3>

        {task.description ? (
          <p
            className={`mt-1.5 text-sm line-clamp-2 leading-relaxed ${
              isCompleted ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            {task.description}
          </p>
        ) : (
          <p className="mt-1.5 text-xs italic text-slate-600">No description provided</p>
        )}
      </div>

      {/* Footer: quick status selector & due date */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/70 pt-3.5">
        <Select
          size="sm"
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          options={TASK_STATUSES}
          ariaLabel="Update task status"
          className="w-36"
          triggerClassName={STATUS_TRIGGER_STYLES[task.status] || STATUS_TRIGGER_STYLES.todo}
        />

        {formattedDate && (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium ${
              isCompleted
                ? 'text-emerald-400/80'
                : isOverdue
                ? 'text-rose-400'
                : 'text-slate-400'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <Calendar className="h-3.5 w-3.5" />
            )}
            {formattedDate}
          </span>
        )}
      </div>
    </div>
  );
};
