/**
 * routes/health.js — System health check endpoint.
 *
 * Why a dedicated router file?
 * - Routes are modular. Each domain (auth, nutrition, user) gets its own router.
 * - Express router instances are mounted in app.js — separation of concerns.
 * - Health endpoint is intentionally simple: no DB calls yet.
 *   In future milestones, it will check DB connectivity and return structured status.
 */

import { Router } from 'express';

const router = Router();

/**
 * GET /api/health
 * Returns server status, environment, and timestamp.
 * Used by:
 *   - Frontend to verify backend connectivity on app start.
 *   - Load balancers / uptime monitors in production.
 */
router.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Calory AI API is running',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

export default router;
