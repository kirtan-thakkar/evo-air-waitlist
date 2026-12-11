import React from 'react';

export default function MagneticButton({ children, className = '', onClick, type = 'button', ...props }) {
  return (
    <button type={type} className={className} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
