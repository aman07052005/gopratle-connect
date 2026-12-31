import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { connectDatabase } from './config/db.js';
import meetingRoutes from './routes/meetings.js';
import { attachSocketServer } from './socket.js';

const requiredEnv = ['MONGODB_URI', 'CLIENT_ORIGIN', 'LIVEKIT_URL', 'LIVEKIT_API_KEY', 'LIVEKIT_API_SECRET'];
for (const key of requiredEnv) {
  if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`);
}

const app = express();
// Render terminates TLS and forwards requests through one trusted proxy.
// This lets Express derive client IPs correctly for express-rate-limit.
app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: '20kb' }));
app.use('/api', rateLimit({ windowMs: 60_000, limit: 100 }));
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'gopratle-connect-api' }));
app.use('/api/meetings', meetingRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status || 500).json({
    message: error.status ? error.message : 'Internal server error'
  });
});

const server = http.createServer(app);
attachSocketServer(server);

const port = process.env.PORT || 5000;
await connectDatabase();
server.listen(port, () => console.log(`API listening on port ${port}`));
