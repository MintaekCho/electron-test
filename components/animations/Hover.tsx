'use client';

import React from 'react';

export interface HoverProps {
  children: React.ReactNode;
  className?: string;
  effect?: 'scale' | 'lift' | 'glow' | 'rotate' | 'brightness';
  duration?: 'fast' | 'normal' | 'slow';
}

export const Hover: React.FC<HoverProps> = ({
  children,
  className = '',
  effect = 'scale',
  duration = 'normal',
}) => {
  const durations = {
    fast: 'duration-fast',
    normal: 'duration-normal',
    slow: 'duration-slow',
  };

  const effects = {
    scale: 'hover:scale-105',
    lift: 'hover:-translate-y-2 hover:shadow-xl',
    glow: 'hover:shadow-glow',
    rotate: 'hover:rotate-3',
    brightness: 'hover:brightness-110',
  };

  return (
    <div
      className={`transition-all ease-easeOut ${durations[duration]} ${effects[effect]} ${className}`}
    >
      {children}
    </div>
  );
};
