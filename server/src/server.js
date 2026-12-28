import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import fs from 'fs';
import { connectDB } from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import leadRoutes from './routes/leadRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import cmsRoutes from './routes/cmsRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import flightRoutes from './routes/flightRoutes.js';

const envPaths = [path.resolve('server/.env'), path.resolve('.env')];
for (const envPath of envPaths) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
    break;
  }
}
if (!process.env.MONGODB_URI) {
  dotenv.config();
}

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Security Middlewares
app.use(
  helmet({
    crossOriginResourcePolicy: false,
    contentSecurityPolicy: false
  })
);

app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Rate Limiting for Public Inquiries
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 30, // Limit each IP to 30 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again in a few minutes.'
  }
});

// Body parsers
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Static Asset Directories
const uploadsPath = process.env.VERCEL ? '/tmp/uploads' : path.resolve('server/uploads');
try {
  if (!fs.existsSync(uploadsPath)) {
    fs.mkdirSync(uploadsPath, { recursive: true });
  }
} catch (e) {
  // Ignore filesystem errors in read-only environments
}
app.use('/uploads', express.static(uploadsPath));


// Live flight metasearch (Wego) — mounted before the DB middleware so a
// flight search never waits on Mongo. Each search polls upstream for up
// to ~30s, so the limit is tighter than the inquiry limiter.
const flightLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 40,
  message: { error: 'rate-limit' }
});
app.use('/api/flights', flightLimiter, flightRoutes);

// Ensure Database Connection for every request (Serverless & Stateful)
app.use(async (req, res, next) => {
  try {
    await connectDB();
  } catch (err) {
    console.error('[DB Connection Middleware Error]', err);
  }
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/leads', inquiryLimiter, leadRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/cms', cmsRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/upload', uploadRoutes);

// AI assistant chat (Gemini) — tighter limit to protect the free quota
const aiLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 30,
  message: { fallback: true, reason: 'rate-limit' }
});
app.use('/api/ai-chat', aiLimiter, aiRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    agency: 'FIAUS Tech',
    tagline: 'Innovate. Automate. Grow.'
  });
});

// Error handling middleware
app.use(errorHandler);

// Start Server in standalone mode (not inside Vercel Serverless Function)
if (!process.env.VERCEL && process.env.NODE_ENV !== 'test') {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FIAUS Tech API Server] Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
}

export default app;


