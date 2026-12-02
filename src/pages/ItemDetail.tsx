import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/items';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { useAppContext } from '../context/AppContext';

export const ItemDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { formatPrice } = useAppContext();

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div>
        <h2>Mahsulot topilmadi</h2>
        <Link to="/items"><Button>Orqaga</Button></Link>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--white)', padding: 20, borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
      <Badge text={product.category} />
      <h1 style={{ margin: '10px 0' }}>{product.title}</h1>
      <p style={{ marginBottom: 12 }}>{product.description}</p>
      <h3 style={{ marginBottom: 16 }}>{formatPrice(product.price)}</h3>
      <Link to="/items"><Button>Orqaga</Button></Link>
    </div>
  );
};
