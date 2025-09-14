import React, { useEffect, useState } from 'react';
import API from '../api';
import ProductGrid from '../components/ProductGrid';
import { useSearchParams } from 'react-router-dom';

export default function Shop(){
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [materials] = useState(['plastic','wood','newspaper','tyres','metal','bamboo']);
  const [filters, setFilters] = useState({ q:'', material:'', category:'', min:0, max:100000 });
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  useEffect(()=>{
    if (categoryParam) setFilters(f => ({ ...f, category: categoryParam }));
    fetchProducts();
    // eslint-disable-next-line
  }, [categoryParam]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await API.get('/products?limit=100');
      setProducts(res.data.products || []);
    } catch(err) { console.error(err); }
    finally { setLoading(false); }
  };

  const filtered = products.filter(p => {
    if (filters.q && !(`${p.title} ${p.description}`).toLowerCase().includes(filters.q.toLowerCase())) return false;
    if (filters.category && p.category !== filters.category) return false;
    if (filters.material && !(p.tags || []).includes(filters.material)) return false;
    if (p.price < filters.min || p.price > filters.max) return false;
    return true;
  });

  const addToCart = async (product) => {
    const token = localStorage.getItem('token');
    if (!token) {
      const stored = JSON.parse(localStorage.getItem('cart') || '[]');
      const idx = stored.findIndex(i => i._id === product._id);
      if (idx > -1) stored[idx].qty += 1; else stored.push({...product, qty:1});
      localStorage.setItem('cart', JSON.stringify(stored));
      alert('Added to local cart');
      return;
    }
    await API.post('/cart', { productId: product._id, qty: 1 });
    alert('Added to cart');
  };

  return (
    <div className="container" style={{ paddingTop:20 }}>
      <div style={{ display:'flex', gap:20, marginBottom:18, alignItems:'center', flexWrap:'wrap' }}>
        <input placeholder="Search products" value={filters.q} onChange={e=>setFilters({...filters, q:e.target.value})} style={{ padding:10, borderRadius:8, border:'1px solid #eee', flex:1 }} />
        <select value={filters.material} onChange={e=>setFilters({...filters, material:e.target.value})} style={{ padding:10, borderRadius:8 }}>
          <option value=''>All materials</option>
          {materials.map(m=> <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={filters.category} onChange={e=>setFilters({...filters, category:e.target.value})} style={{ padding:10, borderRadius:8 }}>
          <option value=''>All categories</option>
          <option value='home'>Home</option>
          <option value='accessories'>Accessories</option>
          <option value='furniture'>Furniture</option>
        </select>
        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <input type="number" placeholder="min" style={{ width:90, padding:8 }} value={filters.min} onChange={e=>setFilters({...filters, min: Number(e.target.value)})} />
          <input type="number" placeholder="max" style={{ width:90, padding:8 }} value={filters.max} onChange={e=>setFilters({...filters, max: Number(e.target.value)})} />
        </div>
      </div>

      {loading ? <p>Loading...</p> : <ProductGrid products={filtered} onAdd={addToCart} />}
    </div>
  );
}
