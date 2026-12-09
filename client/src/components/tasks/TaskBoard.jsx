import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  defaultDropAnimationSideEffects,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { GripVertical } from 'lucide-react';
import { TASK_STATUSES } from '../../constants/taskConstants';
import { TaskCard } from './TaskCard';

const COLUMN_OVER_STYLES = {
  todo: 'border-slate-500/60 bg-slate-800/40 ring-2 ring-slate-500/25',
  in_progress: 'border-indigo-500/60 bg-indigo-950/25 ring-2 ring-indigo-500/25',
  in_review: 'border-amber-500/60 bg-amber-950/20 ring-2 ring-amber-500/25',
  completed: 'border-emerald-500/60 bg-emerald-950/25 ring-2 ring-emerald-500/25',
};

const dropAnimation = {
  duration: 220,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.35',
      },
    },
  }),
};

const DraggableTaskCard = ({ task, onStatusChange, onEdit, onDelete }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task._id,
    data: { task },
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={`relative touch-none transition-all duration-200 ${
        isDragging
          ? 'opacity-30 scale-[0.98] cursor-grabbing'
          : 'cursor-grab active:cursor-grabbing'
      }`}
    >
      {/* Subtle drag handle indicator on hover */}
      <div className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-10 opacity-0 group-hover:opacity-60 transition-opacity">
        <GripVertical className="h-3.5 w-3.5 rotate-90 text-slate-500" />
      </div>
      <TaskCard
        task={task}
        onStatusChange={onStatusChange}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
};

const DroppableColumn = ({ column, tasks, onStatusChange, onEdit, onDelete, isDraggingAny }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.value,
  });

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col rounded-2xl border p-3.5 transition-all duration-200 min-h-[260px] ${
        isOver
          ? COLUMN_OVER_STYLES[column.value] || COLUMN_OVER_STYLES.todo
          : isDraggingAny
          ? 'border-slate-800 bg-slate-900/50'
          : 'border-slate-800/80 bg-slate-900/40'
      }`}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${column.dotClass}`} />
          <h3 className="text-sm font-semibold text-slate-200">{column.label}</h3>
        </div>
        <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-400">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        {tasks.length === 0 ? (
          <div
            className={`flex flex-1 items-center justify-center rounded-xl border border-dashed py-8 text-center text-xs transition-colors ${
              isOver
                ? 'border-indigo-400/50 bg-indigo-500/10 text-indigo-200 font-medium'
                : 'border-slate-800/80 text-slate-500'
            }`}
          >
            {isOver ? `Drop to move to ${column.label}` : `No tasks in ${column.label}`}
          </div>
        ) : (
          tasks.map((task) => (
            <DraggableTaskCard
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
};

export const TaskBoard = ({ tasks, onStatusChange, onEdit, onDelete }) => {
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    })
  );

  const handleDragStart = (event) => {
    const task = event.active.data.current?.task;
    if (task) setActiveTask(task);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;
    const draggedTask = tasks.find((t) => t._id === taskId);

    if (draggedTask && draggedTask.status !== newStatus) {
      onStatusChange(taskId, newStatus);
    }
  };

  const handleDragCancel = () => {
    setActiveTask(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {TASK_STATUSES.map((column) => {
          const columnTasks = tasks.filter((t) => t.status === column.value);
          return (
            <DroppableColumn
              key={column.value}
              column={column}
              tasks={columnTasks}
              onStatusChange={onStatusChange}
              onEdit={onEdit}
              onDelete={onDelete}
              isDraggingAny={Boolean(activeTask)}
            />
          );
        })}
      </div>

      <DragOverlay dropAnimation={dropAnimation}>
        {activeTask ? (
          <div className="rotate-[1.5deg] scale-[1.03] rounded-2xl shadow-2xl shadow-indigo-500/25 ring-2 ring-indigo-500/40 pointer-events-none">
            <TaskCard
              task={activeTask}
              onStatusChange={() => {}}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
