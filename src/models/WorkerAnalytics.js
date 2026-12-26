import mongoose from 'mongoose';

const WorkerAnalyticsSchema = new mongoose.Schema({
  worker: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  totalTasks: {
    type: Number,
    default: 0,
  },
  completedTasks: {
    type: Number,
    default: 0,
  },
  pendingTasks: {
    type: Number,
    default: 0,
  },
  missedTasks: {
    type: Number,
    default: 0,
  },
  workHours: {
    type: Number,
    default: 0,
  },
  performanceScore: {
    type: Number,
    default: 100,
  },
  lastActive: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.WorkerAnalytics || mongoose.model('WorkerAnalytics', WorkerAnalyticsSchema);
