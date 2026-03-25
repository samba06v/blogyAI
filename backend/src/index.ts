import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { blogRoutes } from './routes/blog.routes.js';

config();

const app    = express();
const prisma = new PrismaClient();
const PORT   = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ── Rate Limiting ─────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later.',
});
app.use('/api/', limiter);

// ── Health Check ──────────────────────────────────────────────────────────────
app.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      status:    'healthy',
      timestamp: new Date().toISOString(),
      ai:        'Bytez API (' + (process.env.BYTEZ_MODEL || 'google/gemini-2.5-pro') + ')',
      db:        'connected',
    });
  } catch {
    res.status(500).json({ status: 'unhealthy', db: 'disconnected' });
  }
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/blogs', blogRoutes);
app.use('/api/blog',  blogRoutes); // Compatibility with frontend

// ── 404 fallback ──────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Blogy AI Backend running on port ${PORT}`);
  console.log(`🤖 AI provider: Bytez (${process.env.BYTEZ_MODEL || 'google/gemini-2.5-pro'})`);
  console.log(`🗄️  Database: SQLite via Prisma`);
});

export { prisma };