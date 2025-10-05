'use client';

import React from 'react';

export interface PulseProps {
  children: React.ReactNode;
  className?: string;
  speed?: 'slow' | 'normal' | 'fast';
}

export const Pulse: React.FC<PulseProps> = ({
  children,
  className = '',
  speed = 'normal',
}) => {
  const speeds = {
    slow: 'animate-[pulse_3s_cubic-bezier(0.4,0,0.6,1)_infinite]',
    normal: 'animate-pulse',
    fast: 'animate-[pulse_1s_cubic-bezier(0.4,0,0.6,1)_infinite]',
  };

  return <div className={`${speeds[speed]} ${className}`}>{children}</div>;
};
