import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  to?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  // Fix: Add disabled prop and handle disabled styles
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-dark-bg transition-all duration-300';

  const conditionalStyles = disabled
    ? 'opacity-50 cursor-not-allowed'
    : 'transform hover:-translate-y-0.5';

  const variantStyles = {
    primary: 'bg-soft-gold text-white hover:bg-yellow-500 focus:ring-yellow-400',
    secondary: 'bg-deep-blue text-white hover:bg-blue-800 focus:ring-deep-blue',
    outline: 'bg-transparent border border-soft-gold text-soft-gold hover:bg-soft-gold hover:text-white dark:border-soft-gold dark:text-soft-gold dark:hover:bg-soft-gold dark:hover:text-deep-blue focus:ring-soft-gold',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${conditionalStyles} ${className}`;

  if (to) {
    if (disabled) {
      return (
        <span className={combinedClassName} aria-disabled="true">
          {children}
        </span>
      );
    }
    return (
      <Link to={to} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClassName} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
