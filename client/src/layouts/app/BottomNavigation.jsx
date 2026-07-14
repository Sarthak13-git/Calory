import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../../config/navigation';
import { theme } from '../../components/ui/theme';

/**
 * BottomNavigation — Mobile-only bottom sticky tab navigator bar.
 * Active links highlight with brand accent colors.
 */
export function BottomNavigation() {
  const location = useLocation();

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-40 h-16 flex items-center justify-around border-t select-none bg-zinc-950/80 backdrop-blur-xl border-white/[0.04] md:hidden px-2`}
      aria-label="Mobile Bottom Navigation"
    >
      {NAVIGATION_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;

        return (
          <Link
            key={item.id}
            to={item.path}
            aria-label={item.title}
            className={`flex flex-col items-center justify-center flex-grow py-1 rounded-xl focus:outline-none transition-colors ${
              isActive ? 'text-indigo-400' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className="text-[9px] font-bold tracking-wide mt-1 truncate max-w-[64px]">
              {item.title}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
