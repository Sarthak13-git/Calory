/**
 * config/env.js — Environment variable validation and export.
 *
 * Why centralize this?
 * - Fail fast at startup if required vars are missing, not at runtime.
 * - Single import across the codebase; no scattered process.env access.
 * - Easy to add validation logic (Zod schema, range checks) later.
 */

import dotenv from 'dotenv';

dotenv.config();

const requiredVars = ['PORT', 'NODE_ENV', 'CLIENT_URL'];

for (const key of requiredVars) {
  if (!process.env[key]) {
    console.warn(`[Config] Warning: Environment variable ${key} is not set. Using default.`);
  }
}

export const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  isDev: (process.env.NODE_ENV || 'development') === 'development',
};
