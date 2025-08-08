import React from 'react';

export const Alert: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = '', ...props }) => (
  <div className={`flex items-start gap-2 rounded-md border border-yellow-300 bg-yellow-50 p-3 text-sm ${className}`} {...props} />
);

export const AlertDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ className = '', ...props }) => (
  <p className={`text-gray-800 ${className}`} {...props} />
);

