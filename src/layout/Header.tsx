import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import "./Layout.css";

export const Header: React.FC = () => {
  const { currency, toggleCurrency } = useAppContext();
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container nav-bar">
        <Link to="/" className="brand">Do'kon</Link>
        <nav className="links">
          <Link to="/">Bosh sahifa</Link>
          <Link to="/items">Mahsulotlar</Link>
          <Button onClick={toggleCurrency}>{currency}</Button>
          <Button onClick={() => setOpen(true)}>Aloqa</Button>
        </nav>
      </div>
      <Modal open={open} onClose={() => setOpen(false)}>
        <h3>Aloqa</h3>
        <p style={{ marginTop: 8 }}>Tel: +998 90 123 45 67</p>
      </Modal>
    </header>
  );
};
