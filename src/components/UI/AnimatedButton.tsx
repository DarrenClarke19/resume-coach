'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  icon?: React.ReactNode;
  ripple?: boolean;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
  icon,
  ripple = true,
}) => {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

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

  const handleClick = (e: React.MouseEvent) => {
    if (disabled || loading) return;

    if (ripple) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const newRipple = {
        id: Date.now(),
        x,
        y,
      };
      
      setRipples(prev => [...prev, newRipple]);
      
      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
      }, 600);
    }

    onClick?.();
  };

  // Animation variants
  const buttonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    tap: { 
      scale: 0.95,
      transition: {
        duration: 0.1
      }
    },
    disabled: { 
      scale: 1,
      opacity: 0.6
    }
  };

  const iconVariants = {
    initial: { rotate: 0 },
    loading: { 
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  const rippleVariants = {
    initial: { 
      scale: 0, 
      opacity: 0.7 
    },
    animate: { 
      scale: 4, 
      opacity: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.button
      type={type}
      className={`position-relative overflow-hidden ${buttonClasses}`}
      variants={buttonVariants}
      initial="initial"
      whileHover={disabled || loading ? "initial" : "hover"}
      whileTap={disabled || loading ? "initial" : "tap"}
      animate={disabled ? "disabled" : "initial"}
      disabled={disabled || loading}
      onClick={handleClick}
    >
      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="position-absolute rounded-circle bg-white"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: '20px',
            height: '20px',
            transform: 'translate(-50%, -50%)',
          }}
          variants={rippleVariants}
          initial="initial"
          animate="animate"
        />
      ))}

      {/* Loading spinner */}
      {loading && (
        <motion.i 
          className="bi bi-arrow-clockwise me-2" 
          variants={iconVariants}
          animate="loading"
        />
      )}

      {/* Icon */}
      {icon && !loading && (
        <motion.span 
          className="me-2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          {icon}
        </motion.span>
      )}

      {/* Button text */}
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};

export default AnimatedButton; 