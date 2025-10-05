'use client';

import React, { useEffect, useRef, useState } from 'react';

export interface ScaleInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: 'fast' | 'normal' | 'slow' | 'slower';
  initialScale?: number;
  className?: string;
  triggerOnce?: boolean;
}

export const ScaleIn: React.FC<ScaleInProps> = ({
  children,
  delay = 0,
  duration = 'normal',
  initialScale = 0.8,
  className = '',
  triggerOnce = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [triggerOnce]);

  const durations = {
    fast: 'duration-fast',
    normal: 'duration-normal',
    slow: 'duration-slow',
    slower: 'duration-slower',
  };

  return (
    <div
      ref={ref}
      className={`transition-all ease-easeOut ${durations[duration]} ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0'
      } ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        transform: isVisible ? 'scale(1)' : `scale(${initialScale})`,
      }}
    >
      {children}
    </div>
  );
};
