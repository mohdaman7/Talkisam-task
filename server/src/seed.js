require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Task = require('./models/Task');
const { buildDemoTasks } = require('./utils/demoTasks');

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
    await Task.insertMany(buildDemoTasks(user._id));
    console.log('Seeded 6 sample tasks for demo@taskflow.io');
  }

  await mongoose.connection.close();
  process.exit(0);
};

seedData().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
