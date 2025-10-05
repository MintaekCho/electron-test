'use client';

import React from 'react';
import { Button } from './Button';

export interface HeaderProps {
  logo?: React.ReactNode;
  menuItems?: Array<{ label: string; href: string }>;
  ctaButton?: { label: string; onClick: () => void };
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  logo,
  menuItems = [],
  ctaButton,
  onMenuClick,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary-border bg-primary-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            {logo || (
              <span className="text-xl font-bold text-primary-text">Logo</span>
            )}
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-sm font-medium text-primary-textSecondary hover:text-primary-text transition-colors duration-normal"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            {ctaButton && (
              <Button variant="primary" onClick={ctaButton.onClick}>
                {ctaButton.label}
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-primary-textSecondary hover:text-primary-text hover:bg-white/5"
            onClick={onMenuClick}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};
