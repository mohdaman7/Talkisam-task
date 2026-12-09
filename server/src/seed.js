require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Task = require('./models/Task');

const seedData = async () => {
  await connectDB();

  const demoEmail = 'demo@taskflow.io';
  let user = await User.findOne({ email: demoEmail });

  if (!user) {
    user = await User.create({
      name: 'Demo User',
      email: demoEmail,
      password: 'Password123!',
    });
    console.log('Created demo user: demo@taskflow.io / Password123!');
  } else {
    console.log('Demo user already exists: demo@taskflow.io');
  }

  const existingTasks = await Task.countDocuments({ user: user._id });
  if (existingTasks === 0) {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;

    await Task.insertMany([
      {
        title: 'Design REST API architecture & JWT middleware',
        description: 'Set up Express routes, Mongoose schemas, and Bearer token verification.',
        status: 'completed',
        priority: 'high',
        category: 'Engineering',
        dueDate: new Date(now - 1 * day),
        user: user._id,
      },
      {
        title: 'Build reusable UI component library',
        description: 'Create Button, Input, Select, Modal, Badge, and EmptyState components.',
        status: 'in_review',
        priority: 'medium',
        category: 'Design',
        dueDate: new Date(now + 2 * day),
        user: user._id,
      },
      {
        title: 'Implement Kanban board & quick status updates',
        description: 'Allow instant status transitions between To Do, In Progress, In Review, and Completed.',
        status: 'in_progress',
        priority: 'urgent',
        category: 'Product',
        dueDate: new Date(now + 1 * day),
        user: user._id,
      },
      {
        title: 'Add unit & integration tests for task endpoints',
        description: 'Cover auth registration, login, and CRUD permissions.',
        status: 'todo',
        priority: 'medium',
        category: 'Engineering',
        dueDate: new Date(now + 5 * day),
        user: user._id,
      },
    ]);
    console.log('Seeded 4 sample tasks for demo@taskflow.io');
  }

  await mongoose.connection.close();
  process.exit(0);
};

seedData().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
