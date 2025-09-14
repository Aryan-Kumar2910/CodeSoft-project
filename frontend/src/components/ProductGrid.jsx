import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

export default function ProductGrid({ products = [], onAdd }) {
  return (
    <div className="product-grid container">
      {products.length === 0 && <p style={{ padding:20 }}>Nothing here yet.</p>}
      <div className="grid-cards">
        {products.map(p => <ProductCard key={p._id} product={p} onAdd={onAdd} />)}
      </div>
    </div>
  );
}
