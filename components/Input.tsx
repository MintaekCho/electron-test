import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-primary-text mb-2">
          {label}
        </label>
      )}
      <input
        className={`
          w-full px-3.5 py-2.5 text-sm
          bg-white/5 text-primary-text
          border border-primary-border rounded-md
          placeholder:text-primary-textTertiary
          focus:outline-none focus:bg-white/8 focus:border-primary-accent
          transition-all duration-normal
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-semantic-error focus:border-semantic-error' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-xs text-semantic-error">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1.5 text-xs text-primary-textSecondary">{helperText}</p>
      )}
    </div>
  );
};
