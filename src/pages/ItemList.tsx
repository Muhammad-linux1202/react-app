import React from 'react';
import { products } from '../data/items';
import { ProductCard } from '../components/ProductCard';

export const ItemList: React.FC = () => {
  return (
    <div>
      <h1>Mahsulotlar</h1>
      {products.length === 0 ? (
        <p style={{ marginTop: 16 }}>Hech narsa topilmadi.</p>
      ) : (
        <div className="grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};
