import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema({
  roomName: { type: String, required: true, index: true },
  senderIdentity: { type: String, required: true },
  senderName: { type: String, required: true },
  message: { type: String, required: true, maxlength: 2000, trim: true },
  sentAt: { type: Date, default: Date.now }
}, { timestamps: true });

chatMessageSchema.index({ roomName: 1, sentAt: 1 });

export default mongoose.model('ChatMessage', chatMessageSchema);
