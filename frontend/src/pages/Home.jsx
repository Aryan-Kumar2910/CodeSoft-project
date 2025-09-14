// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import API from '../api';
import { Link } from 'react-router-dom';

export default function Home(){
  const [products, setProducts] = useState([]);
  const [best, setBest] = useState([]);

  useEffect(()=>{ fetchProducts(); },[]);

  async function fetchProducts(){
    try {
      const res = await API.get('/products?limit=12');
      const list = res.data.products || [];
      setProducts(list);
      // pick top 8 or fewer for best sellers
      setBest(list.slice(0, 8));
    } catch (err) {
      console.error(err);
    }
  }

  const addToCart = (product) => {
    const token = localStorage.getItem('token');
    if (!token) {
      // local cart fallback
      const stored = JSON.parse(localStorage.getItem('cart') || '[]');
      const idx = stored.findIndex(i => i._id === product._id);
      if (idx > -1) stored[idx].qty = (stored[idx].qty || 1) + 1;
      else stored.push({ ...product, qty: 1 });
      localStorage.setItem('cart', JSON.stringify(stored));
      alert('Added to cart (local)');
      return;
    }
    // if logged in, call backend cart endpoint
    API.post('/cart', { productId: product._id, qty: 1 })
      .then(() => alert('Added to cart'))
      .catch(err => {
        console.error(err);
        alert('Failed to add to cart');
      });
  };

  return (
    <>
      <Hero />

      <section className="container" style={{ padding: '24px 0' }}>
        <h2 className="section-title">Best sellers</h2>
        <ProductGrid products={best} onAdd={addToCart} />
      </section>

      <section className="container" style={{ padding: '24px 0' }}>
        <h2 className="section-title">Collections</h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap:16 }}>
          <Link className="card" style={{ padding:16, display:'block', background:'#fff', borderRadius:12, textDecoration:'none', color:'#222' }} to="/shop?category=Bags">Bags</Link>
          <Link className="card" style={{ padding:16, display:'block', background:'#fff', borderRadius:12, textDecoration:'none', color:'#222' }} to="/shop?category=Lifestyle">Lifestyle</Link>
          <Link className="card" style={{ padding:16, display:'block', background:'#fff', borderRadius:12, textDecoration:'none', color:'#222' }} to="/shop?category=Office">Office</Link>
          <Link className="card" style={{ padding:16, display:'block', background:'#fff', borderRadius:12, textDecoration:'none', color:'#222' }} to="/shop?category=Kids">Kids</Link>
        </div>
      </section>

      <section className="container" style={{ padding: '28px 0' }}>
        <h2 className="section-title">Impact</h2>

        <div style={{ display:'grid', gridTemplateColumns: '1fr', gap:12 }}>
          <div style={{ background:'#fff', borderRadius:12, padding:12, boxShadow:'0 8px 24px var(--shadow)' }}>
            <div style={{ display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
              <div style={{ width:160, height:110, overflow:'hidden', borderRadius:8, flex:'0 0 160px' }}>
                <img src="/eco-hero.jpg" alt="Impact" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
              </div>

              <div style={{ flex:1, minWidth:200 }}>
                <h3 style={{ margin:0 }}>Our measurable impact</h3>
                <p style={{ color:'#666', marginTop:8 }}>
                  We convert waste into valuable products while supporting local makers — thousands of items diverted from landfill and livelihoods created.
                </p>

                <div style={{ display:'flex', gap:12, marginTop:12, flexWrap:'wrap' }}>
                  <div style={{ padding:8, background:'#f7fff8', borderRadius:8 }}>
                    <div style={{ fontWeight:700, color:'var(--primary)' }}>1,200+</div>
                    <div style={{ fontSize:12, color:'#666' }}>Products sold</div>
                  </div>

                  <div style={{ padding:8, background:'#fff8f0', borderRadius:8 }}>
                    <div style={{ fontWeight:700, color:'var(--accent)' }}>8,500 kg</div>
                    <div style={{ fontSize:12, color:'#666' }}>Waste diverted</div>
                  </div>

                  <div style={{ padding:8, background:'#f0f7ff', borderRadius:8 }}>
                    <div style={{ fontWeight:700, color:'#0a66c2' }}>30+</div>
                    <div style={{ fontSize:12, color:'#666' }}>Makers supported</div>
                  </div>
                </div>

                <div style={{ marginTop:14 }}>
                  <Link className="btn" to="/impact">See full impact report</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
