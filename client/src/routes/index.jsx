import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { AppLayout } from '../layouts/app/AppLayout';
import { Login, Signup, VerifyOtp, ForgotPassword } from '../pages';
import Onboarding from '../pages/onboarding/Onboarding';

// Authenticated Pages
import Dashboard from '../pages/app/Dashboard/Dashboard';
import AnalyzeMeal from '../pages/app/AnalyzeMeal/AnalyzeMeal';
import DailyCheckin from '../pages/app/DailyCheckin/DailyCheckin';
import Progress from '../pages/app/Progress/Progress';
import Goals from '../pages/app/Goals/Goals';
import Profile from '../pages/app/Profile/Profile';

/**
 * AppRoutes — Centralized routing component.
 * Maps URLs to corresponding page components.
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* Root path: redirect to dashboard for logged-in session flow */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Onboarding Flow Route */}
      <Route path="/onboarding" element={<Onboarding />} />

      {/* Authenticated Dashboard Core Layout Route Group */}
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analyze-meal" element={<AnalyzeMeal />} />
        <Route path="/daily-check-in" element={<DailyCheckin />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Authentication Routes (Wrapped in the premium AuthLayout) */}
      <Route
        path="/login"
        element={
          <AuthLayout>
            <Login />
          </AuthLayout>
        }
      />
      <Route
        path="/signup"
        element={
          <AuthLayout>
            <Signup />
          </AuthLayout>
        }
      />
      <Route
        path="/verify-otp"
        element={
          <AuthLayout>
            <VerifyOtp />
          </AuthLayout>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <AuthLayout>
            <ForgotPassword />
          </AuthLayout>
        }
      />

      {/* Fallback route: Redirect unmatched paths to dashboard */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
export default AppRoutes;
