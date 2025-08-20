'use client';

import React, { useState } from 'react';
import { useAuth } from '@/globals/auth-context';
import { ENDPOINTS } from '@/globals/endpoints';
import { STRINGS } from '@/globals/strings';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onCollapse?: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle, onCollapse }) => {
  const { user, logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleCollapseToggle = () => {
    const newCollapsedState = !isCollapsed;
    setIsCollapsed(newCollapsedState);
    onCollapse?.(newCollapsedState);
  };

  const navigationItems = [
    { label: STRINGS.NAV.HOME, href: ENDPOINTS.HOME, icon: 'bi-house' },
    { label: 'Results', href: '/results', icon: 'bi-file-earmark-text' },
    { label: STRINGS.NAV.DASHBOARD, href: ENDPOINTS.DASHBOARD, icon: 'bi-graph-up' },
    { label: STRINGS.NAV.PROFILE, href: ENDPOINTS.PROFILE, icon: 'bi-person' },
    { label: STRINGS.NAV.SETTINGS, href: ENDPOINTS.SETTINGS, icon: 'bi-gear' },
  ];

  const handleLogout = async () => {
    await logout();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark overlay d-md-none"
          style={{ zIndex: 1040, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div className={`
        position-fixed top-0 start-0 h-100 bg-dark-secondary border-end border-dark-primary
        d-flex flex-column shadow-dark-lg sidebar
        ${isOpen ? 'open' : ''} d-md-block
        ${isCollapsed ? 'collapsed' : ''}
      `} style={{ 
        zIndex: 1050, 
        width: isCollapsed ? '4rem' : '280px',
        minWidth: isCollapsed ? '4rem' : '280px',
        maxWidth: isCollapsed ? '4rem' : '280px'
      }}>
        
        {/* Header */}
        <div className="p-3 border-bottom border-dark-primary">
          <div className="d-flex align-items-center justify-content-between">
            {!isCollapsed && (
              <h5 className="mb-0 text-dark-primary fw-bold">
                {STRINGS.LANDING.HERO_TITLE}
              </h5>
            )}
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={handleCollapseToggle}
            >
              <i className={`bi ${isCollapsed ? 'bi-arrow-right' : 'bi-arrow-left'}`}></i>
            </button>
          </div>
        </div>

        {/* User Info */}
        {user && !isCollapsed && (
          <div className="p-3 border-bottom border-dark-primary">
            <div className="d-flex align-items-center">
              <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center me-3"
                   style={{ width: '40px', height: '40px' }}>
                <span className="text-white fw-bold">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="text-dark-primary fw-medium">{user.name}</div>
                <div className="text-dark-secondary small">{user.email}</div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-grow-1 p-3">
          <ul className="nav nav-pills flex-column gap-2">
            {navigationItems.map((item) => (
              <li key={item.href} className="nav-item">
                <a
                  href={item.href}
                  className="nav-link text-dark-secondary d-flex align-items-center gap-3"
                  style={{ 
                    textDecoration: 'none',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)';
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }}
                >
                  <i className={`bi ${item.icon}`} style={{ fontSize: '1.2rem' }}></i>
                  {!isCollapsed && <span>{item.label}</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-3 border-top border-dark-primary">
          <button
            onClick={handleLogout}
            className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2"
          >
            <i className="bi bi-box-arrow-right"></i>
            {!isCollapsed && <span>{STRINGS.NAV.LOGOUT}</span>}
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar; 