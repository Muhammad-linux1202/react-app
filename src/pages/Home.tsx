import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export const Home: React.FC = () => (
  <div>
    <h1>Xush kelibsiz!</h1>

    <Link to="/items">
      <Button>Mahsulotlarni ko'rish</Button>
    </Link>
  </div>
);
