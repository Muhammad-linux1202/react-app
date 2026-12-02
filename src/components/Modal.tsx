import React, { ReactNode } from 'react';
import { Button } from './Button';
import './Components.css';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ open, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        {children}
        <div style={{ marginTop: 12 }}>
          <Button onClick={onClose}>Yopish</Button>
        </div>
      </div>
    </div>
  );
};
