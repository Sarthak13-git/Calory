import React from 'react';

/**
 * Onboarding Configuration Data.
 * Includes icons as simple functional React SVG components.
 */

export const ACTIVITY_LEVELS = [
  {
    id: 'sedentary',
    title: 'Sedentary',
    description: 'Spend most of the day sitting (e.g., desk job, study, relaxing).',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  },
  {
    id: 'lightly_active',
    title: 'Lightly Active',
    description: 'Light exercise or active hobbies 1–3 days a week. Stand or walk occasionally.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4.002 4.002 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4.002 4.002 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    )
  },
  {
    id: 'moderately_active',
    title: 'Moderately Active',
    description: 'Moderate exercise or sports 3–5 days a week. Active lifestyle.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    id: 'very_active',
    title: 'Very Active',
    description: 'Hard training or intense sports 6–7 days a week. Very physically demanding job.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    )
  },
  {
    id: 'athlete',
    title: 'Athlete',
    description: 'Professional athlete training multiple times daily. Heavy physical workload.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l.707-.707m2.808 13.064a3 3 0 01-5.172-2.122 3 3 0 013-3h12a3 3 0 013 3 3 3 0 01-5.172 2.122l-1.04-3.118a1.5 1.5 0 00-2.847 0l-1.04 3.118z" />
      </svg>
    )
  }
];

export const DAILY_STEPS = [
  {
    id: 'less_3k',
    title: 'Less than 3,000',
    description: 'Primarily sedentary, minimal walking throughout the day.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.005 18.003h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    id: '3k_6k',
    title: '3,000–6,000',
    description: 'Light walking, average daily errands, standard office mobility.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4.002 4.002 0 105.656 5.656l1.102-1.101" />
      </svg>
    )
  },
  {
    id: '6k_10k',
    title: '6,000–10,000',
    description: 'Active lifestyle, structured walks or active work commuting.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11a13.919 13.919 0 00-3.44-9.44l-.054-.09A13.916 13.916 0 005 11c0 3.517 1.009 6.799 2.753 9.571m-3.44-2.04A13.916 13.916 0 009 11" />
      </svg>
    )
  },
  {
    id: 'more_10k',
    title: 'More than 10,000',
    description: 'Very active, consistent running, intense steps, or endurance work.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  }
];

export const GOALS = [
  {
    id: 'lose_weight',
    title: 'Lose Weight',
    description: 'Create a calorie deficit to drop body fat and improve tone.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
      </svg>
    )
  },
  {
    id: 'maintain_weight',
    title: 'Maintain Weight',
    description: 'Find nutritional equilibrium for stability, performance, and health.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    )
  },
  {
    id: 'gain_weight',
    title: 'Gain Weight',
    description: 'Caloric surplus for muscle gain, hypertrophy, and size.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    )
  },
  {
    id: 'improve_health',
    title: 'Improve Health',
    description: 'Optimize macronutrients for energy, disease protection, and longevity.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  }
];

export const TIMELINE_PRESETS = [
  { id: '30_days', label: '30 Days', value: 30 },
  { id: '60_days', label: '60 Days', value: 60 },
  { id: '90_days', label: '90 Days', value: 90 },
  { id: '180_days', label: '180 Days', value: 180 },
  { id: '365_days', label: '365 Days', value: 365 }
];

export const DIETS = [
  {
    id: 'veg',
    title: 'Vegetarian',
    description: 'Plant-based diet. Excludes meat, poultry, fish, and seafood.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    )
  },
  {
    id: 'eggetarian',
    title: 'Eggetarian',
    description: 'Vegetarian diet that includes eggs but excludes meat, fish, and dairy.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.2 0-9 4.8-9 11.5a9 9 0 0018 0C21 7.8 13.2 3 12 3z" />
      </svg>
    )
  },
  {
    id: 'non_veg',
    title: 'Non Vegetarian',
    description: 'No restrictions. Includes poultry, red meats, seafood, and animal derivatives.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  },
  {
    id: 'vegan',
    title: 'Vegan',
    description: '100% plant-based. Completely excludes any animal derivatives.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )
  },
  {
    id: 'no_preference',
    title: 'No Preference',
    description: 'Eat anything without specific dietary exclusions or style choices.',
    icon: (className) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];
