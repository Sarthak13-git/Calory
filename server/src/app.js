/**
 * app.js — Express application factory.
 *
 * Why separate app.js from server.js?
 * - app.js creates and configures the Express instance (pure logic, testable).
 * - server.js starts the HTTP listener (side-effect, not imported in tests).
 * - This is the industry-standard pattern for testable Express applications.
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config/env.js';
import healthRouter from './routes/health.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();

// ── Security Middleware ───────────────────────────────────────────────────────
// helmet sets secure HTTP headers (X-Frame-Options, CSP, HSTS, etc.)
// Protects against common web vulnerabilities with near-zero config.
app.use(helmet());

// ── CORS Configuration ────────────────────────────────────────────────────────
// Explicitly whitelist the React dev server and future production domain.
// credentials: true is required for HTTP-only cookies (used in auth milestone).
const corsOptions = {
  origin: config.clientUrl,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));

// ── Request Parsing ───────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));        // Parse JSON bodies; 10kb limit prevents payload attacks
app.use(express.urlencoded({ extended: true }));  // Parse URL-encoded form data

// ── HTTP Request Logger ───────────────────────────────────────────────────────
// morgan 'dev' format: colorized, concise output for development
// In production, use 'combined' and write logs to a file or log service
app.use(morgan(config.isDev ? 'dev' : 'combined'));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/health', healthRouter);

// Future routes will be mounted here:
// app.use('/api/auth', authRouter);
// app.use('/api/users', userRouter);
// app.use('/api/nutrition', nutritionRouter);

// ── 404 & Error Handlers (must be LAST) ──────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

export default app;
