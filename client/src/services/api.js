import axios from 'axios';

/**
 * api.js — Centralized Axios instance.
 *
 * Why a custom instance?
 * - Single place to set baseURL, headers, and timeouts.
 * - Interceptors (auth token injection, error handling) are added here
 *   in future milestones — not scattered across components.
 * - The baseURL reads from the Vite env variable so it works in both
 *   development (proxied to localhost:5000) and production (real domain).
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Required later for HTTP-only cookie auth
});

// ── Request Interceptor ──────────────────────────────────────────────────────
// Placeholder: JWT token injection will be added in the Auth milestone.
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// ── Response Interceptor ─────────────────────────────────────────────────────
// Placeholder: Global error handling (401 redirect, toast) added in Auth milestone.
api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default api;
