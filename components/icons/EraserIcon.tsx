
import React from 'react';

const EraserIcon: React.FC<{className?: string}> = ({className = "w-6 h-6"}) => (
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
    <path d="M19.06 6.06a2 2 0 0 0-2.83-2.83l-8.49 8.48-2.12 5.66 5.66-2.12z" />
    <path d="m22 2-4.17 4.17" />
    <path d="m14 11-2.5 2.5" />
    <path d="M11 14 2 22" />
  </svg>
);

export default EraserIcon;
