'use client';

import React from 'react';
import { useAuth } from '@/globals/auth-context';

interface HeaderProps {
  onMenuToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const { user } = useAuth();

  return (
    <header className="bg-dark-secondary border-bottom border-dark-primary px-3 py-2">
      <div className="d-flex align-items-center justify-content-between">
        {/* Mobile Menu Button */}
        <button
          className="btn btn-outline-secondary d-md-none"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
        >
          <i className="bi bi-list"></i>
        </button>

        {/* Desktop Logo */}
        <div className="d-none d-md-flex align-items-center">
          <h5 className="mb-0 text-dark-primary fw-bold">
            Resume Coach
          </h5>
        </div>

        {/* User Section */}
        <div className="d-flex align-items-center gap-3">
          {/* Notifications */}
          <button className="btn btn-outline-secondary btn-sm position-relative">
            <i className="bi bi-bell"></i>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              3
            </span>
          </button>

          {/* User Menu */}
          {user && (
            <div className="dropdown">
              <button
                className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center gap-2"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center"
                     style={{ width: '32px', height: '32px' }}>
                  <span className="text-white fw-bold small">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="d-none d-sm-inline text-dark-primary">
                  {user.name}
                </span>
              </button>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="/profile">
                    <i className="bi bi-person me-2"></i>
                    Profile
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="/settings">
                    <i className="bi bi-gear me-2"></i>
                    Settings
                  </a>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item text-danger">
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header; 