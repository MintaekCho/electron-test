import React from 'react';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export interface FooterProps {
  logo?: React.ReactNode;
  sections?: FooterSection[];
  socialLinks?: SocialLink[];
  copyright?: string;
  bottomLinks?: FooterLink[];
}

export const Footer: React.FC<FooterProps> = ({
  logo,
  sections = [],
  socialLinks = [],
  copyright,
  bottomLinks = [],
}) => {
  return (
    <footer className="w-full border-t border-primary-border bg-primary-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 py-12 lg:py-16">
          {/* Logo and Description */}
          <div className="col-span-2">
            {logo || (
              <span className="text-xl font-bold text-primary-text">Logo</span>
            )}
            <p className="mt-4 text-sm text-primary-textSecondary max-w-xs">
              Building the future of design systems with modern tools and best practices.
            </p>
            {socialLinks.length > 0 && (
              <div className="flex items-center space-x-4 mt-6">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="text-primary-textSecondary hover:text-primary-text transition-colors duration-normal"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Footer Sections */}
          {sections.map((section, index) => (
            <div key={index} className="col-span-1">
              <h3 className="text-sm font-semibold text-primary-text mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-sm text-primary-textSecondary hover:text-primary-text transition-colors duration-normal"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-border py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-primary-textSecondary">
              {copyright || `© ${new Date().getFullYear()} All rights reserved.`}
            </p>
            {bottomLinks.length > 0 && (
              <div className="flex items-center space-x-6">
                {bottomLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="text-sm text-primary-textSecondary hover:text-primary-text transition-colors duration-normal"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
