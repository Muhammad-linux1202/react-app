import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Card } from './Card';
import { Badge } from './Badge';
import { Button } from './Button';
import { useAppContext } from '../context/AppContext';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { formatPrice } = useAppContext();

  return (
    <Card>
      <Badge text={product.category} />
      <h3 style={{ margin: '8px 0' }}>{product.title}</h3>
      <p style={{ color: 'var(--muted)', marginBottom: 12 }}>{formatPrice(product.price)}</p>
      <Link to={`/items/${product.id}`}>
        <Button>Batafsil</Button>
      </Link>
    </Card>
  );
};
