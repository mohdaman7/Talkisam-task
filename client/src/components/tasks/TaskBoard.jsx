import { TASK_STATUSES } from '../../constants/taskConstants';
import { TaskCard } from './TaskCard';

export const TaskBoard = ({ tasks, onStatusChange, onEdit, onDelete }) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {TASK_STATUSES.map((column) => {
        const columnTasks = tasks.filter((t) => t.status === column.value);

        return (
          <div
            key={column.value}
            className="flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/40 p-3.5"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${column.dotClass}`} />
                <h3 className="text-sm font-semibold text-slate-200">{column.label}</h3>
              </div>
              <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-400">
                {columnTasks.length}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {columnTasks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-800/80 py-8 text-center text-xs text-slate-500">
                  No tasks in {column.label}
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onStatusChange={onStatusChange}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
