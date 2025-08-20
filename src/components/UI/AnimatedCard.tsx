'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedCardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'elevated' | 'outlined';
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  onClick?: () => void;
  hoverable?: boolean;
  delay?: number;
  icon?: React.ReactNode;
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  title,
  subtitle,
  variant = 'default',
  className = '',
  header,
  footer,
  onClick,
  hoverable = false,
  delay = 0,
  icon,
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

  // Animation variants
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    hover: hoverable ? {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    } : {},
    tap: {
      scale: 0.98,
      transition: {
        duration: 0.1
      }
    }
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: { 
      scale: 1, 
      rotate: 0,
      transition: {
        duration: 0.5,
        delay: delay + 0.2,
        type: "spring",
        stiffness: 200
      }
    }
  };

  return (
    <motion.div
      className={cardClasses}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      whileTap="tap"
      onClick={handleClick}
      layout
    >
      {header && (
        <motion.div 
          className="card-header bg-dark-tertiary border-dark-primary"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: delay + 0.1 }}
        >
          {header}
        </motion.div>
      )}
      
      <motion.div 
        className="card-body"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.2 }}
      >
        {icon && (
          <motion.div 
            className="text-center mb-3"
            variants={iconVariants}
            initial="hidden"
            animate="visible"
          >
            {icon}
          </motion.div>
        )}
        
        {title && (
          <motion.h5 
            className="card-title text-dark-primary mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.3 }}
          >
            {title}
          </motion.h5>
        )}
        
        {subtitle && (
          <motion.h6 
            className="card-subtitle mb-3 text-dark-secondary"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.4 }}
          >
            {subtitle}
          </motion.h6>
        )}
        
        <motion.div 
          className="card-text text-dark-primary"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.5 }}
        >
          {children}
        </motion.div>
      </motion.div>
      
      {footer && (
        <motion.div 
          className="card-footer bg-dark-tertiary border-dark-primary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.6 }}
        >
          {footer}
        </motion.div>
      )}
    </motion.div>
  );
};

export default AnimatedCard; 