import React from 'react';
import { motion } from 'framer-motion';
import { Logo } from '../components/ui/Logo';

/**
 * AuthLayout — Reusable Authentication Page Layout.
 * Features a split 45% (brand) and 55% (auth card) desktop interface,
 * collapsing to a single centered card layout on mobile.
 */
export function AuthLayout({ children }) {
  return (
    <div className="min-h-screen w-full flex bg-brand-bg text-brand-text-primary overflow-x-hidden font-sans">
      {/* ── Left Side (45%): Brand/Marketing Showcase (Hidden on Mobile/Tablet) ── */}
      <div className="relative hidden lg:flex lg:w-[42%] xl:w-[45%] flex-col justify-between p-12 xl:p-16 border-r border-zinc-900/50 bg-black/40 overflow-hidden">
        {/* Dynamic Background Glowing Blob Animations */}
        <div className="absolute inset-0 z-0">
          {/* Subtle animated gradient blob 1 */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              x: [0, 20, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 -left-10 h-72 w-72 rounded-full bg-indigo-600/10 blur-[80px]"
          />
          {/* Subtle animated gradient blob 2 */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              x: [0, -25, 0],
              y: [0, 40, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-1/4 -right-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[90px]"
          />
          {/* Subtle dot pattern grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] opacity-70"></div>
        </div>

        {/* Brand Logo Header */}
        <div className="relative z-10">
          <Logo size="lg" />
        </div>

        {/* Feature Copy / Hero Content */}
        <div className="relative z-10 my-auto py-12 max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <h1 className="text-3xl xl:text-[44px] font-extrabold tracking-tight bg-gradient-to-br from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent leading-[1.1] font-sans">
              Lose Weight Smarter.<br />
              Not Harder.
            </h1>
            <p className="mt-5 text-sm xl:text-base text-zinc-400 leading-relaxed font-normal">
              Calory helps you analyze food, track progress, and achieve sustainable weight loss with AI-powered nutrition guidance.
            </p>
          </motion.div>

          {/* Feature Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-8 pt-8 border-t border-zinc-900/60 flex flex-col gap-4.5"
          >
            {[
              "AI Nutrition Analysis",
              "Personalized Goals",
              "Smart Progress Tracking",
              "Science-backed Recommendations"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 border border-blue-500/20">
                  <svg className="h-3 w-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-zinc-300">{feature}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Brand Footer */}
        <div className="relative z-10 text-[11px] text-zinc-500 font-normal tracking-wide">
          © {new Date().getFullYear()} Calory Inc. All rights reserved.
        </div>
      </div>

      {/* ── Right Side (55%): Auth Card Container (Full Screen on Mobile) ── */}
      <div className="flex-grow flex flex-col justify-center items-center p-6 sm:p-12 relative overflow-hidden bg-brand-bg">
        {/* Glow behind mobile card */}
        <div className="absolute inset-0 lg:hidden pointer-events-none z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-indigo-650/10 blur-[80px]"></div>
        </div>

        {/* Mobile Header Logo */}
        <div className="lg:hidden mb-8 relative z-10">
          <Logo size="md" />
        </div>

        {/* Animated Page Wrap */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="w-full flex justify-center z-10"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
