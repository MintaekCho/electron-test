'use client';

import React from 'react';

export interface BounceProps {
  children: React.ReactNode;
  className?: string;
  infinite?: boolean;
}

export const Bounce: React.FC<BounceProps> = ({
  children,
  className = '',
  infinite = false,
}) => {
  return (
    <div
      className={`${infinite ? 'animate-bounce' : ''} ${className}`}
      style={
        !infinite
          ? {
              animation: 'bounce 1s ease-in-out',
            }
          : undefined
      }
    >
      {children}
    </div>
  );
};
