'use client';

import React, { useState } from 'react';
import { Button } from './Button';

export interface NavItem {
  label: string;
  href: string;
  subItems?: Array<{ label: string; href: string }>;
}

export interface NavbarProps {
  logo?: React.ReactNode;
  items?: NavItem[];
  ctaButton?: { label: string; onClick: () => void };
}

export const Navbar: React.FC<NavbarProps> = ({
  logo,
  items = [],
  ctaButton,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-primary-border bg-primary-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            {logo || (
              <span className="text-xl font-bold text-primary-text">Logo</span>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {items.map((item, index) => (
              <div key={index} className="relative">
                {item.subItems ? (
                  <div
                    onMouseEnter={() => setActiveDropdown(index)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className="px-4 py-2 text-sm font-medium text-primary-textSecondary hover:text-primary-text transition-colors duration-normal rounded-md hover:bg-white/5">
                      {item.label}
                      <svg className="inline ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {activeDropdown === index && (
                      <div className="absolute top-full left-0 mt-1 w-48 rounded-lg border border-primary-border bg-primary-surface shadow-lg">
                        {item.subItems.map((subItem, subIndex) => (
                          <a
                            key={subIndex}
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-primary-textSecondary hover:text-primary-text hover:bg-white/5 first:rounded-t-lg last:rounded-b-lg transition-colors duration-normal"
                          >
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="px-4 py-2 text-sm font-medium text-primary-textSecondary hover:text-primary-text transition-colors duration-normal rounded-md hover:bg-white/5 block"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* CTA and Mobile Menu */}
          <div className="flex items-center space-x-4">
            {ctaButton && (
              <div className="hidden md:block">
                <Button variant="primary" onClick={ctaButton.onClick}>
                  {ctaButton.label}
                </Button>
              </div>
            )}
            <button
              className="md:hidden p-2 rounded-md text-primary-textSecondary hover:text-primary-text hover:bg-white/5"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-primary-border py-4 space-y-2">
            {items.map((item, index) => (
              <div key={index}>
                <a
                  href={item.href}
                  className="block px-4 py-2 text-sm text-primary-textSecondary hover:text-primary-text hover:bg-white/5 rounded-md transition-colors duration-normal"
                >
                  {item.label}
                </a>
                {item.subItems && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.subItems.map((subItem, subIndex) => (
                      <a
                        key={subIndex}
                        href={subItem.href}
                        className="block px-4 py-2 text-sm text-primary-textTertiary hover:text-primary-textSecondary hover:bg-white/5 rounded-md transition-colors duration-normal"
                      >
                        {subItem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {ctaButton && (
              <div className="px-4 pt-2">
                <Button variant="primary" onClick={ctaButton.onClick} className="w-full">
                  {ctaButton.label}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
