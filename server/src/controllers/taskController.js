const Task = require('../models/Task');
const { TASK_STATUSES, TASK_PRIORITIES } = require('../models/Task');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { buildDemoTasks } = require('../utils/demoTasks');

/**
 * @route   GET /api/tasks
 * @desc    Fetch all tasks for the authenticated user with filtering, search & sorting
 * @access  Private
 */
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, search, sortBy = 'createdAt', order = 'desc' } = req.query;

  const filter = { user: req.user._id };

  if (status && status !== 'all' && TASK_STATUSES.includes(status)) {
    filter.status = status;
  }

  if (priority && priority !== 'all' && TASK_PRIORITIES.includes(priority)) {
    filter.priority = priority;
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [{ title: regex }, { description: regex }, { category: regex }];
  }

  const allowedSortFields = ['createdAt', 'updatedAt', 'dueDate', 'priority', 'status', 'title'];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
  const sortOrder = order === 'asc' ? 1 : -1;

  const [tasks, allUserTasks] = await Promise.all([
    Task.find(filter).sort({ [sortField]: sortOrder }),
    Task.find({ user: req.user._id }).select('status priority dueDate'),
  ]);

  const now = new Date();
  const stats = {
    total: allUserTasks.length,
    todo: allUserTasks.filter((t) => t.status === 'todo').length,
    in_progress: allUserTasks.filter((t) => t.status === 'in_progress').length,
    in_review: allUserTasks.filter((t) => t.status === 'in_review').length,
    completed: allUserTasks.filter((t) => t.status === 'completed').length,
    overdue: allUserTasks.filter(
      (t) => t.dueDate && new Date(t.dueDate) < now && t.status !== 'completed'
    ).length,
  };

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: {
      tasks,
      stats,
    },
  });
});

/**
 * @route   POST /api/tasks
 * @desc    Create a new task
 * @access  Private
 */
const createTask = asyncHandler(async (req, res, next) => {
  const { title, description, status, priority, category, dueDate } = req.body;

  if (!title || !title.trim()) {
    return next(new AppError('Task title is required.', 400));
  }

  const task = await Task.create({
    title: title.trim(),
    description: description ? description.trim() : '',
    status: status || 'todo',
    priority: priority || 'medium',
    category: category ? category.trim() : 'General',
    dueDate: dueDate || null,
    user: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: { task },
  });
});

/**
 * @route   GET /api/tasks/:id
 * @desc    Get a single task by ID
 * @access  Private
 */
const getTaskById = asyncHandler(async (req, res, next) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    return next(new AppError('Task not found.', 404));
  }

  res.status(200).json({
    success: true,
    data: { task },
  });
});

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update task details
 * @access  Private
 */
const updateTask = asyncHandler(async (req, res, next) => {
  const allowedFields = ['title', 'description', 'status', 'priority', 'category', 'dueDate'];
  const updates = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    updates,
    { new: true, runValidators: true }
  );

  if (!task) {
    return next(new AppError('Task not found.', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Task updated successfully',
    data: { task },
  });
});

/**
 * @route   PATCH /api/tasks/:id/status
 * @desc    Quickly update task status
 * @access  Private
 */
const updateTaskStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;

  if (!status || !TASK_STATUSES.includes(status)) {
    return next(
      new AppError(
        `Invalid status. Must be one of: ${TASK_STATUSES.join(', ')}`,
        400
      )
    );
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { status },
    { new: true, runValidators: true }
  );

  if (!task) {
    return next(new AppError('Task not found.', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Task status updated',
    data: { task },
  });
});

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete a task
 * @access  Private
 */
const deleteTask = asyncHandler(async (req, res, next) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });

  if (!task) {
    return next(new AppError('Task not found.', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully',
  });
});

/**
 * @route   POST /api/tasks/seed-demo
 * @desc    Create 6 sample demo tasks for the authenticated user
 * @access  Private
 */
const seedDemoTasks = asyncHandler(async (req, res) => {
  const demoTasks = buildDemoTasks(req.user._id);
  const tasks = await Task.insertMany(demoTasks);

  res.status(201).json({
    success: true,
    message: '6 demo tasks added to your workspace',
    count: tasks.length,
    data: { tasks },
  });
});

module.exports = {
  getTasks,
  createTask,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask,
  seedDemoTasks,
};
