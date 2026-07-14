import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { theme } from '../../components/ui/theme';

/**
 * SidebarItem — Nav item with active gradient sliders, icon layout, left accent indicators, and label delays.
 */
export function SidebarItem({ id, label, icon: Icon, path, isSidebarExpanded = false, onClick }) {
  const location = useLocation();
  const isActive = location.pathname === path;

  return (
    <Link
      to={path}
      onClick={onClick}
      aria-label={label}
      className={`relative w-full h-11 flex items-center rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer pl-5 ${
        isActive
          ? 'text-white'
          : 'text-zinc-400 hover:text-zinc-250 hover:bg-white/[0.01]'
      } ${theme.transitions.all}`}
    >
      {/* Active Gradient Slide & Glow Background */}
      {isActive && (
        <motion.div
          layoutId="sidebarActiveBackground"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-indigo-600/90 to-purple-600/95 rounded-xl shadow-[0_8px_25px_rgba(99,102,241,0.28)] border border-indigo-500/25 -z-10"
        />
      )}

      {/* Left accent indicator pill */}
      {isActive && (
        <motion.div
          layoutId="sidebarActiveIndicator"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          className="absolute left-1.5 top-3.5 bottom-3.5 w-1 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]"
        />
      )}

      {/* Fixed Icon container (aligned so it never moves) */}
      <div className="flex items-center justify-center shrink-0 w-6 h-6 z-10">
        <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`} />
      </div>

      {/* Animated Label fade with delayed entrance */}
      <AnimatePresence initial={false}>
        {isSidebarExpanded && (
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.15, ease: 'easeOut', delay: 0.08 }}
            className="text-xs font-semibold tracking-wide ml-3.5 whitespace-nowrap min-w-0 z-10"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );
}
