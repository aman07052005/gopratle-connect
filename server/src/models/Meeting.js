import mongoose from 'mongoose';

const participantSchema = new mongoose.Schema({
  identity: { type: String, required: true },
  displayName: { type: String, required: true },
  joinedAt: { type: Date, default: Date.now },
  leftAt: { type: Date, default: null }
}, { _id: false });

const meetingSchema = new mongoose.Schema({
  roomName: { type: String, required: true, unique: true, index: true },
  createdBy: { type: String, required: true },
  status: { type: String, enum: ['active', 'ended'], default: 'active' },
  participants: { type: [participantSchema], default: [] },
  startedAt: { type: Date, default: Date.now },
  endedAt: { type: Date, default: null }
}, { timestamps: true });

export default mongoose.model('Meeting', meetingSchema);
