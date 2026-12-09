const buildDemoTasks = (userId) => {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  return [
    {
      title: 'Design REST API architecture & JWT middleware',
      description: 'Set up Express routes, Mongoose schemas, and Bearer token verification.',
      status: 'completed',
      priority: 'high',
      category: 'Engineering',
      dueDate: new Date(now - 2 * day),
      user: userId,
    },
    {
      title: 'Build reusable UI component library',
      description: 'Create Button, Input, Select, DatePicker, Modal, and Skeleton components.',
      status: 'completed',
      priority: 'medium',
      category: 'Design',
      dueDate: new Date(now + 1 * day),
      user: userId,
    },
    {
      title: 'Implement Kanban board & quick status updates',
      description: 'Allow instant status transitions between To Do, In Progress, In Review, and Completed.',
      status: 'in_progress',
      priority: 'urgent',
      category: 'Product',
      dueDate: new Date(now + 2 * day),
      user: userId,
    },
    {
      title: 'Audit API error handling & rate limiting',
      description: 'Ensure all validation errors return structured JSON responses with proper HTTP codes.',
      status: 'in_review',
      priority: 'high',
      category: 'Engineering',
      dueDate: new Date(now - 1 * day),
      user: userId,
    },
    {
      title: 'Prepare release notes & onboarding checklist',
      description: 'Document key features, keyboard shortcuts, and deployment environment variables.',
      status: 'todo',
      priority: 'low',
      category: 'Operations',
      dueDate: new Date(now + 5 * day),
      user: userId,
    },
    {
      title: 'Optimize dashboard query & index performance',
      description: 'Verify MongoDB compound indexes on user, status, and priority filters.',
      status: 'todo',
      priority: 'medium',
      category: 'Engineering',
      dueDate: new Date(now + 4 * day),
      user: userId,
    },
  ];
};

module.exports = { buildDemoTasks };
