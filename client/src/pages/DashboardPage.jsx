import { useCallback, useEffect, useState } from 'react';
import { Plus, ClipboardList, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { taskService } from '../services/taskService';
import { Navbar } from '../components/layout/Navbar';
import { StatsGrid } from '../components/tasks/StatsGrid';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { TaskCard } from '../components/tasks/TaskCard';
import { TaskBoard } from '../components/tasks/TaskBoard';
import { TaskModal } from '../components/tasks/TaskModal';
import { DeleteConfirmModal } from '../components/tasks/DeleteConfirmModal';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { TaskSkeleton, StatsSkeleton } from '../components/tasks/TaskSkeleton';

const DEFAULT_STATS = {
  total: 0,
  todo: 0,
  in_progress: 0,
  in_review: 0,
  completed: 0,
  overdue: 0,
};

export const DashboardPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [loading, setLoading] = useState(true);

  // Filters & view state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  // Modals state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [savingTask, setSavingTask] = useState(false);

  const [deletingTask, setDeletingTask] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [seedingDemo, setSeedingDemo] = useState(false);

  const fetchTasks = useCallback(async () => {
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (viewMode === 'grid' && statusFilter !== 'all') params.status = statusFilter;
      if (priorityFilter !== 'all') params.priority = priorityFilter;

      const data = await taskService.getTasks(params);
      setTasks(data.tasks);
      setStats(data.stats || DEFAULT_STATS);
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Failed to load tasks.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, priorityFilter, viewMode, showToast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchTasks]);

  const handleOpenCreate = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleSaveTask = async (payload) => {
    setSavingTask(true);
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask._id, payload);
        showToast('Task updated successfully', 'success');
      } else {
        await taskService.createTask(payload);
        showToast('Task created successfully', 'success');
      }
      setIsTaskModalOpen(false);
      setEditingTask(null);
      await fetchTasks();
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Unable to save task.',
        'error'
      );
    } finally {
      setSavingTask(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    const previousTasks = tasks;
    const previousStats = stats;

    // Optimistic UI update for instant 0ms drag-and-drop & dropdown feedback
    const updatedTasks = tasks.map((t) =>
      t._id === taskId ? { ...t, status: newStatus } : t
    );
    setTasks(updatedTasks);

    const targetTask = tasks.find((t) => t._id === taskId);
    if (targetTask && targetTask.status !== newStatus) {
      const oldKey = targetTask.status;
      setStats((prev) => ({
        ...prev,
        [oldKey]: Math.max(0, (prev[oldKey] || 0) - 1),
        [newStatus]: (prev[newStatus] || 0) + 1,
      }));
    }

    try {
      await taskService.updateTaskStatus(taskId, newStatus);
      showToast('Status updated', 'success');
      fetchTasks();
    } catch (error) {
      setTasks(previousTasks);
      setStats(previousStats);
      showToast(
        error.response?.data?.message || 'Failed to update status.',
        'error'
      );
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTask) return;
    setIsDeleting(true);
    try {
      await taskService.deleteTask(deletingTask._id);
      showToast('Task deleted', 'info');
      setDeletingTask(null);
      await fetchTasks();
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Failed to delete task.',
        'error'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleLoadDemoTasks = async () => {
    setSeedingDemo(true);
    try {
      await taskService.seedDemoTasks();
      showToast('Added 6 demo tasks to your workspace', 'success');
      await fetchTasks();
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Failed to load demo tasks.',
        'error'
      );
    } finally {
      setSeedingDemo(false);
    }
  };

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar onCreateTask={handleOpenCreate} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back, {firstName}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Track progress, update task statuses, and stay ahead of your deadlines.
            </p>
          </div>
          <Button onClick={handleOpenCreate} className="sm:hidden w-full">
            <Plus className="h-4 w-4" />
            New Task
          </Button>
        </div>

        {/* KPI Cards */}
        {loading ? <StatsSkeleton /> : <StatsGrid stats={stats} />}

        {/* Filters */}
        <TaskFilters
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Task List / Board */}
        {loading ? (
          <TaskSkeleton viewMode={viewMode} />
        ) : tasks.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title={
              search || statusFilter !== 'all' || priorityFilter !== 'all'
                ? 'No matching tasks found'
                : 'Your workspace is empty'
            }
            description={
              search || statusFilter !== 'all' || priorityFilter !== 'all'
                ? 'Try clearing or adjusting your search and filter criteria.'
                : 'Create your first task to start tracking progress and deadlines.'
            }
            action={
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button onClick={handleOpenCreate}>
                  <Plus className="h-4 w-4" />
                  Create First Task
                </Button>
                {!search && statusFilter === 'all' && priorityFilter === 'all' && (
                  <Button
                    variant="secondary"
                    onClick={handleLoadDemoTasks}
                    loading={seedingDemo}
                  >
                    <Sparkles className="h-4 w-4 text-indigo-400" />
                    Load 6 Demo Tasks
                  </Button>
                )}
              </div>
            }
          />
        ) : viewMode === 'board' ? (
          <TaskBoard
            tasks={tasks}
            onStatusChange={handleStatusChange}
            onEdit={handleOpenEdit}
            onDelete={setDeletingTask}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onStatusChange={handleStatusChange}
                onEdit={handleOpenEdit}
                onDelete={setDeletingTask}
              />
            ))}
          </div>
        )}
      </main>

      {/* Create / Edit Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        initialTask={editingTask}
        saving={savingTask}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
        taskTitle={deletingTask?.title}
        deleting={isDeleting}
      />
    </div>
  );
};
