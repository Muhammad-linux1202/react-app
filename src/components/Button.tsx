import React from 'react';
import './Components.css';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, ...props }) => (
  <button className="btn" {...props}>
    {children}
  </button>
);
