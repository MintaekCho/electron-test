import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  hover = false,
}) => {
  const baseStyles = 'bg-primary-surface border border-primary-border rounded-lg';

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const hoverStyles = hover ? 'transition-all duration-normal hover:shadow-lg hover:border-primary-accent/50' : '';

  return (
    <div className={`${baseStyles} ${paddings[padding]} ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
};
