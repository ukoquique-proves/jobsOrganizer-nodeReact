import React from 'react';

type Variant = 'primary' | 'secondary' | 'danger';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'px-4 py-2 bg-accent text-white rounded-md hover:bg-accent-dark focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition-colors',
  secondary:
    'px-4 py-2 bg-bg-secondary text-text-primary border border-border-primary rounded-md hover:bg-bg-secondary-dark focus:outline-none focus:ring-2 focus:ring-border-primary focus:ring-opacity-50 transition-colors',
  danger:
    'px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-colors',
};

const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', ...props }) => {
  const classes = variantClasses[variant] || variantClasses.primary;

  return <button className={`${classes} ${className}`} {...props} />;
};

export default Button;
