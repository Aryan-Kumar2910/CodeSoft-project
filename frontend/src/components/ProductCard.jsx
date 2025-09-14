import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { BACKEND_ORIGIN } from '../api';

export default function ProductCard({ product, onAdd }) {
  const raw = product?.images?.[0];
  const image = raw && raw.trim() !== "" ? (raw.startsWith('http') ? raw : `${BACKEND_ORIGIN}${raw}`) : "https://placehold.co/400x400?text=No+Image";

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} className="img-wrap">
        <img
          src={image}
          alt={product.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400?text=No+Image"; }}
        />
      </Link>

      <div className="meta">
        <Link to={`/product/${product._id}`} className="title">{product.title}</Link>
        <div className="price-row">
          <div className="price">₹{product.price}</div>
          {product.oldPrice && <div className="old">₹{product.oldPrice}</div>}
        </div>
        <div className="actions">
          <button className="btn small" onClick={() => onAdd && onAdd(product)}>Add to cart</button>
          {product.stock === 0 && <div className="sold">Sold out</div>}
        </div>
      </div>
    </div>
  );
}
