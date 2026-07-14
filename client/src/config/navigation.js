import {
  LayoutDashboard,
  Camera,
  ClipboardCheck,
  TrendingUp,
  Target,
  User
} from 'lucide-react';

/**
 * Centered Navigation Configuration.
 * Maps dashboard routes, titles, subtitles, icons, and path selectors.
 */
export const NAVIGATION_ITEMS = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    subtitle: 'Overview of your calorie budget, activity targets, and goals.',
    icon: LayoutDashboard,
    path: '/dashboard'
  },
  {
    id: 'analyze-meal',
    title: 'Analyze Meal',
    subtitle: 'Upload a photo or describe your meal to get instant AI calorie analysis.',
    icon: Camera,
    path: '/analyze-meal'
  },
  {
    id: 'daily-check-in',
    title: 'Daily Check-in',
    subtitle: 'Log your weight, water intake, sleep, and physical conditions.',
    icon: ClipboardCheck,
    path: '/daily-check-in'
  },
  {
    id: 'progress',
    title: 'Progress',
    subtitle: 'Science-backed insights on weight trends and nutrient history over time.',
    icon: TrendingUp,
    path: '/progress'
  },
  {
    id: 'goals',
    title: 'My Goals',
    subtitle: 'Manage and scale target weight metrics, daily steps, and budget levels.',
    icon: Target,
    path: '/goals'
  },
  {
    id: 'profile',
    title: 'Profile',
    subtitle: 'Update account parameters, physical indices, and diet style settings.',
    icon: User,
    path: '/profile'
  }
];
