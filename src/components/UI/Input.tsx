'use client';

import React, { forwardRef } from 'react';

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  className = '',
  icon,
  size = 'md',
}, ref) => {
  // Map custom sizes to Bootstrap classes
  const getBootstrapSize = (size: string) => {
    switch (size) {
      case 'sm':
        return 'form-control-sm';
      case 'lg':
        return 'form-control-lg';
      default:
        return '';
    }
  };

  const inputClasses = [
    'form-control',
    getBootstrapSize(size),
    error ? 'is-invalid' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className="mb-3">
      {label && (
        <label className="form-label text-dark-primary">
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </label>
      )}
      <div className="position-relative">
        {icon && (
          <div className="position-absolute top-50 start-0 translate-middle-y ms-3">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          type={type}
          className={inputClasses}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          style={icon ? { paddingLeft: '2.5rem' } : {}}
        />
      </div>
      {error && (
        <div className="invalid-feedback d-block">
          {error}
        </div>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input; 