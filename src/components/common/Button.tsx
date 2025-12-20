import { type ReactNode } from 'react';

interface ButtonProps {
  onClick: () => void;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  disabled?: boolean;
  className?: string;
  title?: string;
  icon?: ReactNode;
}

export function Button({
  onClick,
  children,
  variant = 'secondary',
  disabled = false,
  className = '',
  title,
  icon,
}: ButtonProps) {
  const baseClasses = 'px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap';
  
  const variantClasses = {
    primary: 'text-white bg-primary hover:bg-primary/80',
    secondary: 'text-text-muted hover:text-white bg-surface-highlight/50 hover:bg-surface-highlight border border-surface-highlight',
    success: 'text-black bg-success hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] flex items-center gap-2 uppercase tracking-wide font-bold',
    danger: 'text-white bg-danger hover:bg-red-600',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      title={title}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}

