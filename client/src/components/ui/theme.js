/**
 * Calory Reusable Design System Tokens & Shared UI Primitives.
 * 
 * Central reference language for visual styles across Onboarding, Dashboard,
 * Analyze Meal, check-ins, progress tracking, goals, and profiles.
 */

export const theme = {
  // Brand color utilities
  colors: {
    bg: 'bg-[#030712]',
    // Card styles
    cardBg: 'bg-zinc-950/60',
    cardBorder: 'border-white/[0.07]',
    cardBorderActive: 'border-indigo-500 bg-indigo-500/[0.03]',
    cardBorderHover: 'hover:border-zinc-700/80 hover:bg-zinc-900/10',
    // Text levels
    textPrimary: 'text-zinc-100',
    textSecondary: 'text-zinc-400',
    textMuted: 'text-zinc-500',
    accentText: 'text-indigo-400',
    accentBg: 'bg-indigo-500',
    accentBorder: 'border-indigo-500',
    // Error indicators
    errorText: 'text-red-400',
    errorBorder: 'border-red-500/60',
    errorBgGlow: 'focus:ring-red-500/10 focus:border-red-500',
  },

  // Border radius scale
  radius: {
    card: 'rounded-[24px]',
    input: 'rounded-xl',
    button: 'rounded-xl',
    badge: 'rounded-full',
  },

  // Drop shadow effects
  shadows: {
    card: 'shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_rgba(99,102,241,0.02)]',
    cardActive: 'shadow-[0_8px_30px_-5px_rgba(99,102,241,0.08)]',
    btnPrimary: 'shadow-[0_1px_2px_rgba(0,0,0,0.1),inset_0_1.5px_0_rgba(255,255,255,0.15)]',
    btnSecondary: 'shadow-sm',
  },

  // Shared transition durations
  transitions: {
    duration: 'duration-250',
    timing: 'ease-out',
    all: 'transition-all duration-250 ease-out',
  },

  // Spacing layout scale
  spacing: {
    cardPadding: 'p-6 sm:p-8 md:p-10',
    formGap: 'flex flex-col gap-5.5',
    headerGap: 'flex flex-col gap-2.5 mb-8',
    itemGap: 'gap-3',
  },

  // Typography scale
  typography: {
    h1: 'text-3xl xl:text-[44px] font-extrabold tracking-tight bg-gradient-to-br from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent leading-[1.1] font-sans',
    h2: 'text-2xl font-bold tracking-tight text-white font-sans',
    body: 'text-sm text-zinc-400 leading-relaxed font-normal',
    label: 'text-[11px] font-semibold uppercase tracking-wider text-zinc-400 select-none',
    caption: 'text-xs text-zinc-500 font-normal leading-normal',
  },

  // Shared UI component variant utilities
  buttons: {
    base: 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-250 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#030712] disabled:opacity-50 disabled:pointer-events-none tracking-wide text-sm',
    primary: 'bg-gradient-to-r from-blue-600 to-indigo-650 hover:from-blue-550 hover:to-indigo-550 text-white shadow-[0_1px_2px_rgba(0,0,0,0.1),inset_0_1.5px_0_rgba(255,255,255,0.15)] border border-blue-700/40 focus:ring-blue-500/80',
    secondary: 'bg-zinc-900/50 hover:bg-zinc-900 text-zinc-200 hover:text-white border border-zinc-850/80 hover:border-zinc-750/60 focus:ring-zinc-800 shadow-sm',
    danger: 'bg-red-650 text-white hover:bg-red-600 focus:ring-red-500',
    ghost: 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40 focus:ring-zinc-800',
    link: 'text-indigo-400 hover:text-indigo-300 underline underline-offset-4 focus:ring-indigo-500 p-0',
    sizes: {
      sm: 'h-9 px-3.5 text-xs',
      md: 'h-11 px-4.5',
      lg: 'h-12 px-6.5 text-base',
    }
  },

  inputs: {
    base: 'w-full h-11 px-3.5 bg-zinc-950/60 border rounded-xl text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none transition-all duration-250 ease-out',
    normal: 'border-zinc-800/80 hover:border-zinc-700/60 focus:border-indigo-500/80 focus:ring-4 focus:ring-indigo-500/10',
    error: 'border-red-500/60 focus:border-red-500 focus:ring-4 focus:ring-red-500/10',
  }
};
