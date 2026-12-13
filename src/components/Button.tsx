import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E36] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap shrink-0 cursor-pointer';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: 'bg-[#0F1E36] text-white hover:bg-[#1A2F52]',
    secondary: 'bg-[#14532D] text-white hover:bg-[#1A6B3A]',
    outline: 'bg-white text-[#0F1E36] border border-[#0F1E36]/20 hover:border-[#0F1E36]/50 hover:bg-[#F9F7F3]',
    ghost: 'bg-transparent text-[#0F1E36] hover:bg-[#0F1E36]/6',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'text-xs px-3 py-1.5 min-h-[34px] rounded-md',
    md: 'text-sm px-4 py-2 min-h-[40px] rounded-lg',
    lg: 'text-sm px-6 py-3 min-h-[46px] rounded-lg',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
};
