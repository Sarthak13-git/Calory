/**
 * server.js — HTTP server entry point.
 *
 * This file's sole responsibility is to start listening.
 * All Express configuration lives in app.js.
 *
 * Graceful shutdown is wired here so the server can finish
 * in-flight requests before terminating (important in production).
 */

import app from './src/app.js';
import { config } from './src/config/env.js';

const server = app.listen(config.port, () => {
  console.log(`\n🚀 Calory AI API Server`);
  console.log(`   Environment : ${config.nodeEnv}`);
  console.log(`   Port        : ${config.port}`);
  console.log(`   Health      : http://localhost:${config.port}/api/health\n`);
});

// ── Graceful Shutdown ─────────────────────────────────────────────────────────
// SIGTERM is sent by process managers (PM2, Docker) when stopping the container.
// SIGINT is Ctrl+C in terminal.
const gracefulShutdown = (signal) => {
  console.log(`\n[Server] ${signal} received. Shutting down gracefully...`);
  server.close(() => {
    console.log('[Server] HTTP server closed.');
    process.exit(0);
  });
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Catch unhandled promise rejections — log and exit so the process manager restarts.
process.on('unhandledRejection', (reason) => {
  console.error('[Server] Unhandled Rejection:', reason);
  server.close(() => process.exit(1));
});
