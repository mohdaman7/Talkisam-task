import { useEffect, useState } from 'react';
import {
  TASK_CATEGORIES,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from '../../constants/taskConstants';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Select } from '../ui/Select';

const INITIAL_FORM = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  category: 'General',
  dueDate: '',
};

export const TaskModal = ({ isOpen, onClose, onSave, initialTask = null, saving }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialTask) {
      setFormData({
        title: initialTask.title || '',
        description: initialTask.description || '',
        status: initialTask.status || 'todo',
        priority: initialTask.priority || 'medium',
        category: initialTask.category || 'General',
        dueDate: initialTask.dueDate ? initialTask.dueDate.slice(0, 10) : '',
      });
    } else {
      setFormData(INITIAL_FORM);
    }
    setError('');
  }, [initialTask, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || formData.title.trim().length < 2) {
      setError('Task title must be at least 2 characters.');
      return;
    }
    onSave({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate || null,
    });
  };

  const isEditing = Boolean(initialTask);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Task' : 'Create New Task'}
      subtitle={
        isEditing
          ? 'Update task details, priority, or current status.'
          : 'Add a new deliverable to your workspace.'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Task Title"
          name="title"
          placeholder="e.g., Implement JWT authentication flow"
          value={formData.title}
          onChange={handleChange}
          error={error}
          autoFocus
        />

        <div className="space-y-1.5">
          <label
            htmlFor="task-description"
            className="block text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            Description
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            placeholder="Add context, acceptance criteria, or notes..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={TASK_STATUSES.map((s) => ({ value: s.value, label: s.label }))}
          />
          <Select
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={TASK_PRIORITIES.map((p) => ({ value: p.value, label: p.label }))}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={TASK_CATEGORIES.map((c) => ({ value: c, label: c }))}
          />
          <Input
            label="Due Date"
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-800/80 pt-4">
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            {isEditing ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
