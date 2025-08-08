import React from 'react';

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'secondary' | 'outline';
};

export const Badge: React.FC<BadgeProps> = ({ className = '', variant = 'default', ...props }) => {
  const variantClass =
    variant === 'secondary'
      ? 'bg-white/90 text-gray-900'
      : variant === 'outline'
      ? 'border border-gray-300 text-gray-700'
      : 'bg-gray-900 text-white';
  return <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${variantClass} ${className}`} {...props} />;
};

