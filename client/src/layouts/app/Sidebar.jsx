import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '../../components/ui/Logo';
import { SidebarItem } from './SidebarItem';
import { NAVIGATION_ITEMS } from '../../config/navigation';
import { theme } from '../../components/ui/theme';

/**
 * Sidebar — Data-driven sliding navigation panel.
 * Features a floating design with outer margins, glassmorphism, and smooth layout resizing.
 */
export function Sidebar({
  isExpanded = false,
  onHoverChange,
  isDrawerOpen = false,
  onCloseDrawer,
  showLogo = true
}) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (onHoverChange) onHoverChange(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (onHoverChange) onHoverChange(false);
  };

  // Expanded if hovered (Desktop) or drawer is open (Tablet)
  const expanded = isExpanded || isHovered || isDrawerOpen;

  return (
    <aside
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`fixed top-4 left-4 h-[calc(100vh-2rem)] z-40 flex flex-col justify-between p-3.5 pt-6 pb-6 border select-none bg-zinc-950/45 backdrop-blur-xl border-white/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-all duration-250 ease-out ${
        expanded ? 'w-[240px] rounded-[24px]' : 'w-[72px] rounded-[24px]'
      } ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
    >
      {/* Upper Navigation Items List */}
      <div className="flex flex-col gap-6.5 w-full">
        {/* Brand Logo Header */}
        {showLogo && (
          <div className="flex items-center w-full px-2.5 h-8 overflow-hidden">
            <Logo size="sm" showText={expanded} />
          </div>
        )}

        {/* Dynamic Sidebar Nav mapping */}
        <nav className="flex flex-col gap-1.5 w-full" aria-label="Main Navigation">
          {NAVIGATION_ITEMS.map((item) => (
            <SidebarItem
              key={item.id}
              id={item.id}
              label={item.title}
              icon={item.icon}
              path={item.path}
              isSidebarExpanded={expanded}
              onClick={onCloseDrawer}
            />
          ))}
        </nav>
      </div>

      {/* Pinned Profile footer */}
      <div className="w-full border-t border-white/[0.04] pt-4 mt-auto">
        <div
          className={`flex items-center rounded-xl p-2.5 transition-all hover:bg-white/[0.02] cursor-pointer ${
            expanded ? 'gap-3 px-3' : 'justify-center'
          }`}
        >
          {/* Avatar Profile */}
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-lg shadow-indigo-500/10 border border-white/10 select-none">
            JD
          </div>

          {/* User metadata */}
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex-grow flex items-center justify-between min-w-0"
              >
                <div className="flex flex-col text-left min-w-0">
                  <span className="text-xs font-bold text-zinc-100 truncate">
                    John Doe
                  </span>
                  <span className={`text-[10px] ${theme.colors.textMuted} font-semibold tracking-wide truncate mt-0.5`}>
                    View Profile
                  </span>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-500 shrink-0 ml-1" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );
}
export default Sidebar;
