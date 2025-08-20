'use client';

import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
  icon,
}) => {
  // Map custom variants to Bootstrap classes
  const getBootstrapVariant = (variant: string) => {
    switch (variant) {
      case 'primary':
        return 'btn-primary';
      case 'secondary':
        return 'btn-secondary';
      case 'outline':
        return 'btn-outline-primary';
      case 'ghost':
        return 'btn-outline-secondary';
      default:
        return 'btn-primary';
    }
  };

  // Map custom sizes to Bootstrap classes
  const getBootstrapSize = (size: string) => {
    switch (size) {
      case 'sm':
        return 'btn-sm';
      case 'lg':
        return 'btn-lg';
      default:
        return '';
    }
  };

  const buttonClasses = [
    'btn',
    getBootstrapVariant(variant),
    getBootstrapSize(size),
    loading ? 'disabled' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && (
        <i className="bi bi-arrow-clockwise me-2" style={{ animation: 'spin 1s linear infinite' }}></i>
      )}
      {icon && !loading && <span className="me-2">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

export default Button; 