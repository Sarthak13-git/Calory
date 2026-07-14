import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MainContent } from './MainContent';
import { BottomNavigation } from './BottomNavigation';

/**
 * AppLayout — Unified Core authenticated layout coordinator.
 * Renders data-driven sidebars, headers, bottom bars, and handles automated page transitions.
 */
export function AppLayout() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const location = useLocation();

  const handleMenuClick = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleHoverChange = (expanded) => {
    setIsSidebarExpanded(expanded);
  };

  return (
    <div className="min-h-screen w-full flex bg-[#030712] text-zinc-100 font-sans relative overflow-x-hidden">
      {/* Dynamic Overlay Backdrop for Tablet Drawer Navigation */}
      {isDrawerOpen && (
        <div
          onClick={handleCloseDrawer}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden transition-all duration-300"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Component */}
      <Sidebar
        isExpanded={isSidebarExpanded}
        onHoverChange={handleHoverChange}
        isDrawerOpen={isDrawerOpen}
        onCloseDrawer={handleCloseDrawer}
      />

      {/* Header Sticky Component */}
      <Header
        onMenuClick={handleMenuClick}
        isSidebarExpanded={isSidebarExpanded}
      />

      {/* MainContent offset viewport container with nested animated routes */}
      <MainContent isSidebarExpanded={isSidebarExpanded}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.135, ease: 'easeInOut' }}
            className="w-full h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </MainContent>

      {/* Mobile Sticky Bottom Tab Navigator */}
      <BottomNavigation />
    </div>
  );
}
export default AppLayout;
