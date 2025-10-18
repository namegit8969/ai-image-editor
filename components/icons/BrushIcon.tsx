
import React from 'react';

const BrushIcon: React.FC<{className?: string}> = ({className = "w-6 h-6"}) => (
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
    <path d="M9.06 11.9 16 5.01l4 4-6.91 6.91a2.12 2.12 0 0 1-3 0Z" />
    <path d="m21.5 5.5-4-4" />
    <path d="M12.06 11.9 2 22h4.92l2.48-2.48" />
  </svg>
);

export default BrushIcon;
