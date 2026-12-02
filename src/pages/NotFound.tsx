import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export const NotFound: React.FC = () => (
  <div style={{ textAlign: 'center', padding: '40px 0' }}>
    <h1>404</h1>
    <p style={{ margin: '10px 0' }}>Sahifa topilmadi</p>
    <Link to="/"><Button>Bosh sahifaga</Button></Link>
  </div>
);
