'use client';

import React, { useEffect, useRef, useState } from 'react';

export interface SlideInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: 'fast' | 'normal' | 'slow' | 'slower';
  direction?: 'left' | 'right' | 'top' | 'bottom';
  className?: string;
  triggerOnce?: boolean;
}

export const SlideIn: React.FC<SlideInProps> = ({
  children,
  delay = 0,
  duration = 'normal',
  direction = 'left',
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

  const initialTransforms = {
    left: '-translate-x-full',
    right: 'translate-x-full',
    top: '-translate-y-full',
    bottom: 'translate-y-full',
  };

  return (
    <div
      ref={ref}
      className={`transition-transform ease-easeOut ${durations[duration]} ${
        isVisible ? 'translate-x-0 translate-y-0' : initialTransforms[direction]
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};
