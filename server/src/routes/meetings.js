import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { AccessToken } from 'livekit-server-sdk';
import Meeting from '../models/Meeting.js';
import ChatMessage from '../models/ChatMessage.js';

const router = Router();
const MAX_PARTICIPANTS = 5;

function requiredString(value, field, max = 80) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) {
    const error = new Error(`${field} is required and must be at most ${max} characters`);
    error.status = 400;
    throw error;
  }
  return value.trim();
}

router.post('/', async (req, res, next) => {
  try {
    const displayName = requiredString(req.body.displayName, 'displayName');
    const roomName = `gp-${randomUUID().slice(0, 8)}`;
    const meeting = await Meeting.create({ roomName, createdBy: displayName });
    res.status(201).json({
      roomName: meeting.roomName,
      inviteUrl: `${process.env.CLIENT_ORIGIN}/room/${meeting.roomName}`
    });
  } catch (error) { next(error); }
});

router.post('/:roomName/join', async (req, res, next) => {
  try {
    const displayName = requiredString(req.body.displayName, 'displayName');
    const roomName = requiredString(req.params.roomName, 'roomName', 100);
    const meeting = await Meeting.findOne({ roomName, status: 'active' });
    if (!meeting) return res.status(404).json({ message: 'Meeting not found or already ended' });

    // Enforce the five-person room limit on the server, not only in the UI.
    const activeCount = meeting.participants.filter(p => !p.leftAt).length;
    const existing = meeting.participants.find(p => p.displayName === displayName && !p.leftAt);
    if (activeCount >= MAX_PARTICIPANTS && !existing) {
      return res.status(409).json({ message: `This meeting is full. A maximum of ${MAX_PARTICIPANTS} participants can join.` });
    }

    const identity = existing?.identity ?? randomUUID();
    if (!existing) meeting.participants.push({ identity, displayName });
    await meeting.save();

    const token = new AccessToken(
      process.env.LIVEKIT_API_KEY,
      process.env.LIVEKIT_API_SECRET,
      { identity, name: displayName, ttl: '2h' }
    );
    token.addGrant({ roomJoin: true, room: roomName, canPublish: true, canSubscribe: true });

    res.json({
      token: await token.toJwt(),
      identity,
      roomName,
      livekitUrl: process.env.LIVEKIT_URL
    });
  } catch (error) { next(error); }
});

router.get('/:roomName/messages', async (req, res, next) => {
  try {
    const roomName = requiredString(req.params.roomName, 'roomName', 100);
    const messages = await ChatMessage.find({ roomName })
      .sort({ sentAt: 1 }).limit(100).lean();
    res.json({ messages });
  } catch (error) { next(error); }
});

router.post('/:roomName/leave', async (req, res, next) => {
  try {
    const { identity } = req.body;
    if (typeof identity !== 'string' || !identity) {
      return res.status(400).json({ message: 'identity is required' });
    }
    const meeting = await Meeting.findOne({ roomName: req.params.roomName, status: 'active' });
    if (!meeting) return res.status(404).json({ message: 'Meeting not found' });

    const participant = meeting.participants.find(p => p.identity === identity && !p.leftAt);
    if (participant) participant.leftAt = new Date();
    const remaining = meeting.participants.filter(p => !p.leftAt).length;
    if (remaining === 0) {
      meeting.status = 'ended';
      meeting.endedAt = new Date();
    }
    await meeting.save();
    res.json({ status: meeting.status });
  } catch (error) { next(error); }
});

export default router;
