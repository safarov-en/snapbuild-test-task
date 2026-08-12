import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const base = "px-5 py-2.5 rounded-xl font-semibold text-xs transition-all focus:outline-none flex items-center justify-center gap-2 cursor-pointer";
  const variants = {
    primary: "snap-btn-primary shadow-sm",
    secondary: "bg-[#F5F5F7] hover:bg-zinc-200 text-black",
    outline: "bg-white hover:bg-zinc-50 text-black border border-black/10",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};