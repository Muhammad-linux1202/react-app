import React from 'react';
import './Components.css';

export const Badge: React.FC<{ text: string }> = ({ text }) => (
  <span className="badge">{text}</span>
);
