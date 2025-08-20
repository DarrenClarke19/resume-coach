'use client';

import React, { useState } from 'react';
import { useAuth } from '@/globals/auth-context';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarCollapse = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed);
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark-primary">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-dark-primary">Loading...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, render children without layout
  if (!isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className={`d-flex min-vh-100 bg-dark-primary ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={handleSidebarToggle}
        onCollapse={handleSidebarCollapse}
      />
      
      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column main-content">
        {/* Header */}
        <Header onMenuToggle={handleSidebarToggle} />
        
        {/* Page Content */}
        <main className="flex-grow-1 p-4">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout; 