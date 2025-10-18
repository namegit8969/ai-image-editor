import React from 'react';

const MagicWandIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M15 4V2"/>
    <path d="M15 10V8"/>
    <path d="M12.5 6.5h-1"/>
    <path d="M17.5 6.5h-1"/>
    <path d="M20 9l-1.5-1.5"/>
    <path d="M4 21l6-6"/>
    <path d="M22 13a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5 2.5 2.5 0 0 1 2.5-2.5 2.5 2.5 0 0 1 2.5 2.5z"/>
    <path d="M10 3 8 2 6 3"/>
  </svg>
);

export default MagicWandIcon;
