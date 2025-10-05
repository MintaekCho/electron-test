'use client';

import React from 'react';

export interface StaggerProps {
  children: React.ReactNode[];
  delay?: number;
  className?: string;
}

export const Stagger: React.FC<StaggerProps> = ({
  children,
  delay = 100,
  className = '',
}) => {
  return (
    <div className={className}>
      {React.Children.map(children, (child, index) => (
        <div
          className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]"
          style={{ animationDelay: `${index * delay}ms` }}
        >
          {child}
        </div>
      ))}
    </div>
  );
};
