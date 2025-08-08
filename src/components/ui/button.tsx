import React from 'react';

type ButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'size'> & {
  variant?: 'default' | 'outline';
  size?: 'sm' | 'md' | 'lg';
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'md', ...rest }, ref) => {
    const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors';
    const sizeClass = size === 'sm' ? 'px-3 py-1.5 text-sm' : size === 'lg' ? 'px-5 py-3 text-base' : 'px-4 py-2 text-sm';
    const styles = variant === 'outline'
      ? 'border border-gray-300 text-gray-800 bg-white hover:bg-gray-50'
      : 'bg-gray-900 text-white hover:bg-gray-800';
    return <button ref={ref} className={`${base} ${sizeClass} ${styles} ${className}`} {...rest} />;
  }
);
Button.displayName = 'Button';

