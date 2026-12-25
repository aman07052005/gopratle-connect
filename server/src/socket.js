import { Server } from 'socket.io';
import ChatMessage from './models/ChatMessage.js';

export function attachSocketServer(httpServer) {
  const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_ORIGIN, methods: ['GET', 'POST'] }
  });

  io.on('connection', socket => {
    socket.on('room:join', ({ roomName }) => {
      if (typeof roomName === 'string' && roomName.length <= 100) {
        socket.join(roomName);
      }
    });

    socket.on('chat:send', async (payload, acknowledge) => {
      try {
        const { roomName, senderIdentity, senderName, message } = payload ?? {};
        if (![roomName, senderIdentity, senderName, message].every(v => typeof v === 'string' && v.trim())) {
          return acknowledge?.({ ok: false, message: 'Invalid message payload' });
        }
        if (message.length > 2000) {
          return acknowledge?.({ ok: false, message: 'Message is too long' });
        }
        const saved = await ChatMessage.create({
          roomName, senderIdentity, senderName, message: message.trim()
        });
        const result = {
          id: saved.id, roomName, senderIdentity, senderName,
          message: saved.message, sentAt: saved.sentAt
        };
        io.to(roomName).emit('chat:new', result);
        acknowledge?.({ ok: true, message: result });
      } catch {
        acknowledge?.({ ok: false, message: 'Unable to send message right now' });
      }
    });
  });

  return io;
}
