import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API, { BACKEND_ORIGIN } from '../api';

export default function ProductPage(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(()=>{ if (id) fetchOne(); }, [id]);

  const fetchOne = async () => {
    try {
      const res = await API.get(`/products/${id}`);
      setProduct(res.data);
    } catch(err) { console.error(err); }
  };

  const addToCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      const stored = JSON.parse(localStorage.getItem('cart') || '[]');
      const idx = stored.findIndex(i => i._id === product._id);
      if (idx > -1) stored[idx].qty += qty; else stored.push({...product, qty});
      localStorage.setItem('cart', JSON.stringify(stored));
      alert('Added to local cart');
      return;
    }
    await API.post('/cart', { productId: product._id, qty });
    alert('Added to cart');
  };

  if (!product) return <div className="container" style={{ paddingTop:20 }}>Loading...</div>;

  const raw = product?.images?.[0];
  const mainImg = raw ? (raw.startsWith('http') ? raw : `${BACKEND_ORIGIN}${raw}`) : 'https://placehold.co/600x600?text=No+Image';

  return (
    <div className="container" style={{ paddingTop:20 }}>
      <div style={{ display:'flex', gap:20, flexWrap:'wrap' }}>
        <div style={{ minWidth:300, maxWidth:520 }}>
          <img src={mainImg} alt={product.title} style={{ width:'100%', borderRadius:10 }} />
        </div>

        <div style={{ flex:1 }}>
          <h2>{product.title}</h2>
          <p style={{ color:'#666' }}>{product.description}</p>
          <div style={{ display:'flex', gap:12, alignItems:'center', marginTop:8 }}>
            <div style={{ fontSize:20, fontWeight:700, color:'var(--primary)' }}>₹{product.price}</div>
            {product.oldPrice && <div style={{ textDecoration:'line-through', color:'#999' }}>₹{product.oldPrice}</div>}
          </div>

          <div style={{ marginTop:12 }}>
            <div style={{ fontSize:13, color:'#666' }}><strong>Made from:</strong> {product.tags && product.tags.length ? product.tags.join(', ') : 'Various recycled materials'}</div>
          </div>

          <div style={{ marginTop:12, display:'flex', gap:12, alignItems:'center' }}>
            <input type="number" min="1" value={qty} onChange={e=>setQty(Number(e.target.value))} style={{ width:80, padding:8 }} />
            <button className="btn" onClick={addToCart}>Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
