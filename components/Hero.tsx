import React from 'react';
import { Button } from './Button';

export interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryButton?: { label: string; onClick: () => void };
  secondaryButton?: { label: string; onClick: () => void };
  backgroundGradient?: 'purpleBlue' | 'warmFlame' | 'nightFade' | 'springWarmth';
  image?: string;
  align?: 'left' | 'center';
}

export const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  description,
  primaryButton,
  secondaryButton,
  backgroundGradient,
  image,
  align = 'center',
}) => {
  const gradients = {
    purpleBlue: 'bg-gradient-purple-blue',
    warmFlame: 'bg-gradient-warm-flame',
    nightFade: 'bg-gradient-night-fade',
    springWarmth: 'bg-gradient-spring-warmth',
  };

  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
  };

  return (
    <section className="relative w-full overflow-hidden bg-primary-background">
      {/* Background Gradient */}
      {backgroundGradient && (
        <div className={`absolute inset-0 ${gradients[backgroundGradient]} opacity-10`} />
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 lg:py-32">
          {/* Content */}
          <div className={`flex flex-col ${alignmentClasses[align]} space-y-6 lg:space-y-8`}>
            {subtitle && (
              <span className="inline-block px-4 py-1.5 text-sm font-medium text-primary-accent bg-primary-accent/10 rounded-full">
                {subtitle}
              </span>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-text leading-tight">
              {title}
            </h1>

            {description && (
              <p className="text-lg sm:text-xl text-primary-textSecondary max-w-2xl">
                {description}
              </p>
            )}

            {(primaryButton || secondaryButton) && (
              <div className="flex flex-col sm:flex-row gap-4">
                {primaryButton && (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={primaryButton.onClick}
                  >
                    {primaryButton.label}
                  </Button>
                )}
                {secondaryButton && (
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={secondaryButton.onClick}
                  >
                    {secondaryButton.label}
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Image */}
          {image && (
            <div className="relative lg:h-[500px] h-[300px] rounded-2xl overflow-hidden shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-accent/20 to-transparent" />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-background to-transparent" />
    </section>
  );
};
