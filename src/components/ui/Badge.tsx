import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ children }) => {
  return (
    <span className="text-[10px] font-bold uppercase tracking-widest text-black bg-white px-3 py-1 rounded-full border border-black/10 shadow-xs">
      {children}
    </span>
  );
};