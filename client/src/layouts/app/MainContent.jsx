import React from 'react';
import { theme } from '../../components/ui/theme';

/**
 * MainContent — Centered container wrapper that handles padding, responsive margin offsets,
 * and max-width boundaries. Individual pages contain no layout logic.
 * Consumes design system spacing scale (1600px max content width).
 */
export function MainContent({ children, isSidebarExpanded = false }) {
  return (
    <main
      className={`min-h-screen w-full flex flex-col pt-16 pb-20 lg:pb-0 transition-all duration-250 ease-out ${
        isSidebarExpanded ? 'lg:pl-[272px]' : 'lg:pl-[104px]'
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto flex-grow px-4 sm:px-6 lg:px-10 py-10 select-none">
        {children}
      </div>
    </main>
  );
}
export default MainContent;
