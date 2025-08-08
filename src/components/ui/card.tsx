import React from 'react';

type BaseProps = React.HTMLAttributes<HTMLDivElement> & { children?: React.ReactNode };

export const Card: React.FC<BaseProps> = ({ className = '', ...props }) => (
  <div className={`rounded-lg border bg-white shadow-sm ${className}`} {...props} />
);

export const CardHeader: React.FC<BaseProps> = ({ className = '', ...props }) => (
  <div className={`p-4 ${className}`} {...props} />
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ className = '', ...props }) => (
  <h3 className={`text-lg font-semibold leading-none tracking-tight ${className}`} {...props} />
);

export const CardContent: React.FC<BaseProps> = ({ className = '', ...props }) => (
  <div className={`p-4 pt-0 ${className}`} {...props} />
);

