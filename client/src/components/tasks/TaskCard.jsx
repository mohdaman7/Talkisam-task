import { Calendar, Pencil, Trash2, Tag } from 'lucide-react';
import {
  TASK_STATUSES,
  getPriorityMeta,
  getStatusMeta,
} from '../../constants/taskConstants';
import { Badge } from '../ui/Badge';

export const TaskCard = ({ task, onStatusChange, onEdit, onDelete }) => {
  const statusMeta = getStatusMeta(task.status);
  const priorityMeta = getPriorityMeta(task.priority);

  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== 'completed';

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-slate-900/90">
      <div>
        {/* Top badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className={priorityMeta.badgeClass}>{priorityMeta.label}</Badge>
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
            task.status === 'completed'
              ? 'text-slate-400 line-through'
              : 'text-slate-100'
          }`}
        >
          {task.title}
        </h3>

        {task.description ? (
          <p className="mt-1.5 text-sm text-slate-400 line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        ) : (
          <p className="mt-1.5 text-xs italic text-slate-600">No description provided</p>
        )}
      </div>

      {/* Footer: quick status selector & due date */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/70 pt-3.5">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${statusMeta.dotClass}`} />
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
            aria-label="Update task status"
            className="rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-slate-200 focus:border-indigo-500/70 focus:outline-none cursor-pointer hover:border-slate-700"
          >
            {TASK_STATUSES.map((s) => (
              <option key={s.value} value={s.value} className="bg-slate-900">
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {formattedDate && (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium ${
              isOverdue ? 'text-rose-400' : 'text-slate-400'
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            {formattedDate}
          </span>
        )}
      </div>
    </div>
  );
};
