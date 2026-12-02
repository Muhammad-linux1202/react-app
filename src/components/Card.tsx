import React, { ReactNode } from 'react';
import './Components.css';

export const Card: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="card">{children}</div>
);
