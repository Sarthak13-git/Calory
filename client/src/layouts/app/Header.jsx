import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../../config/navigation';
import { theme } from '../../components/ui/theme';

/**
 * Header — Sticky top header that dynamically fetches page titles and subtitles
 * and maps layout triggers for tablet overlay sidebars.
 * Consumes design system glassmorphism border colors and text styles.
 */
export function Header({ onMenuClick, isSidebarExpanded = false }) {
  const location = useLocation();

  // Find active nav config entry to dynamically populate headers
  const currentItem = NAVIGATION_ITEMS.find((item) => item.path === location.pathname) || {
    title: 'Calory',
    subtitle: 'Premium Nutrition Tracking'
  };

  return (
    <header
      className={`fixed top-0 right-0 z-30 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-10 border-b select-none bg-zinc-950/45 backdrop-blur-md border-white/[0.04] transition-all duration-250 ease-out ${
        isSidebarExpanded ? 'lg:pl-[272px] lg:w-full' : 'lg:pl-[104px] lg:w-full'
      } w-full`}
    >
      {/* Left side: Hamburger button + Page Title metadata */}
      <div className="flex items-center gap-3.5 min-w-0">
        {/* Menu toggle drawer trigger (hidden on desktop) */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle Navigation Drawer"
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.05] bg-zinc-900/60 text-zinc-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Dynamic headings with premium typography */}
        <div className="flex flex-col text-left min-w-0">
          <h1 className="text-sm sm:text-base font-bold text-zinc-100 tracking-wide truncate font-sans">
            {currentItem.title}
          </h1>
          <p className={`text-[10px] sm:text-xs ${theme.colors.textMuted} truncate mt-0.5 max-w-[280px] sm:max-w-md md:max-w-xl font-normal leading-relaxed`}>
            {currentItem.subtitle}
          </p>
        </div>
      </div>

      {/* Right side: Indicators + Profile Avatar */}
      <div className="flex items-center gap-4 shrink-0 select-none">
        {/* Notification placeholder indicator */}
        <button
          type="button"
          aria-label="View Notifications"
          className="relative h-9 w-9 flex items-center justify-center rounded-xl border border-white/[0.05] bg-zinc-900/60 text-zinc-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        >
          <Bell className="h-4.5 w-4.5" />
          {/* Notification blue dot */}
          <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-blue-500 ring-2 ring-[#030712]" />
        </button>

        {/* Profile Avatar placeholder */}
        <div className="h-8.5 w-8.5 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-lg border border-white/10 select-none">
          JD
        </div>
      </div>
    </header>
  );
}
export default Header;
