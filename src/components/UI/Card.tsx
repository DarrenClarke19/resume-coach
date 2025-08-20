'use client';

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'elevated' | 'outlined';
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  onClick?: () => void;
  hoverable?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  variant = 'default',
  className = '',
  header,
  footer,
  onClick,
  hoverable = false,
}) => {
  // Map custom variants to Bootstrap classes
  const getBootstrapVariant = (variant: string) => {
    switch (variant) {
      case 'elevated':
        return 'shadow-dark-lg';
      case 'outlined':
        return 'border border-dark-primary';
      default:
        return 'shadow-dark';
    }
  };

  const cardClasses = [
    'card',
    'bg-dark-secondary',
    'border-dark-primary',
    getBootstrapVariant(variant),
    hoverable ? 'cursor-pointer' : '',
    onClick ? 'cursor-pointer' : '',
    className,
  ].filter(Boolean).join(' ');

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div className={cardClasses} onClick={handleClick}>
      {header && (
        <div className="card-header bg-dark-tertiary border-dark-primary">
          {header}
        </div>
      )}
      
      <div className="card-body">
        {title && (
          <h5 className="card-title text-dark-primary mb-2">
            {title}
          </h5>
        )}
        {subtitle && (
          <h6 className="card-subtitle mb-3 text-dark-secondary">
            {subtitle}
          </h6>
        )}
        <div className="card-text text-dark-primary">
          {children}
        </div>
      </div>
      
      {footer && (
        <div className="card-footer bg-dark-tertiary border-dark-primary">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card; 