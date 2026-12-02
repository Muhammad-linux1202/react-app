import React from 'react';
import './Components.css';

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input className="input" {...props} />
);
