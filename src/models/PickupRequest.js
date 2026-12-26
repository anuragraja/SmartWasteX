import mongoose from 'mongoose';

const PickupRequestSchema = new mongoose.Schema({
  area: {
    type: String,
    required: [true, 'Please specify an area'],
  },
  requestedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  assignedWorker: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
  },
  status: {
    type: String,
    enum: ['Pending', 'Assigned', 'Completed'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.PickupRequest || mongoose.model('PickupRequest', PickupRequestSchema);
