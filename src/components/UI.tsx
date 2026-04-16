import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '../lib/utils';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading,
  ...props
}) => {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90',
    secondary: 'bg-accent text-white hover:bg-accent/90',
    outline: 'bg-transparent border-[1.5px] border-primary text-primary hover:bg-gray-50',
    ghost: 'bg-transparent hover:bg-gray-100',
  };

  const sizes = {
    sm: 'px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em]',
    md: 'px-6 py-3 text-xs font-bold uppercase tracking-[0.1em]',
    lg: 'px-8 py-4 text-sm font-bold uppercase tracking-[0.1em]',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(
        'inline-flex items-center justify-center rounded-[4px] transition-all disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading || (props.disabled as boolean)}
      {...props}
    >
      {isLoading ? (
        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
      ) : null}
      {children as React.ReactNode}
    </motion.button>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }> = ({
  label,
  error,
  className,
  ...props
}) => {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted ml-1">{label}</label>}
      <input
        className={cn(
          'w-full px-4 py-3 rounded-[4px] border border-border focus:border-primary outline-none transition-all bg-white',
          error && 'border-red-500 focus:border-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
};

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string }> = ({
  label,
  error,
  className,
  children,
  ...props
}) => {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted ml-1">{label}</label>}
      <select
        className={cn(
          'w-full px-4 py-3 rounded-[4px] border border-border focus:border-primary outline-none transition-all bg-white appearance-none',
          error && 'border-red-500 focus:border-red-500',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn('bg-white rounded-[4px] border border-border p-6', className)}>
    {children}
  </div>
);
