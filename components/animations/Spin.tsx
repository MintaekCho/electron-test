'use client';

import React from 'react';

export interface SpinProps {
  children: React.ReactNode;
  className?: string;
  speed?: 'slow' | 'normal' | 'fast';
}

export const Spin: React.FC<SpinProps> = ({
  children,
  className = '',
  speed = 'normal',
}) => {
  const speeds = {
    slow: 'animate-[spin_3s_linear_infinite]',
    normal: 'animate-[spin_1s_linear_infinite]',
    fast: 'animate-[spin_0.5s_linear_infinite]',
  };

  return <div className={`${speeds[speed]} ${className}`}>{children}</div>;
};
