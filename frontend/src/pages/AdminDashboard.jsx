// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import API, { BACKEND_ORIGIN } from '../api';
import AdminProductForm from '../components/AdminProductForm';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // product to edit or null
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await API.get('/products?limit=200');
      setProducts(res.data.products || []);
    } catch (err) {
      console.error(err);
      alert('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const onCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const onEdit = (p) => {
    setEditing(p);
    setShowForm(true);
  };

  const onDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      setProducts(products.filter(p => p._id !== id));
      alert('Deleted');
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  const onSaved = (savedProduct) => {
    setShowForm(false);
    setEditing(null);
    // refresh list (or update local)
    const idx = products.findIndex(p => p._id === savedProduct._id);
    if (idx > -1) {
      const copy = [...products];
      copy[idx] = savedProduct;
      setProducts(copy);
    } else {
      setProducts([savedProduct, ...products]);
    }
  };

  return (
    <div className="admin-page container" style={{ paddingTop: 20 }}>
      <div className="admin-header">
        <h2>Admin Panel</h2>
        <div>
          <button className="btn" onClick={onCreate}>Add product</button>
          <button className="btn" style={{ marginLeft:8 }} onClick={fetchProducts}>Refresh</button>
        </div>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="admin-grid">
          {products.map(p => (
            <div key={p._id} className="admin-card">
              <div className="thumb">
                <img src={(p.images && p.images[0]) ? (p.images[0].startsWith('http') ? p.images[0] : `${BACKEND_ORIGIN}${p.images[0]}`) : 'https://placehold.co/320x200?text=No+Image'} alt={p.title} />
              </div>
              <div className="meta">
                <div className="title">{p.title}</div>
                <div className="cat">{p.category || '—'}</div>
                <div className="price">₹{p.price}</div>
                <div className="actions">
                  <button className="btn small" onClick={()=>onEdit(p)}>Edit</button>
                  <button className="btn small" style={{ background:'#c0392b', marginLeft:8 }} onClick={()=>onDelete(p._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && <div className="admin-form-modal">
        <div className="admin-form-sheet">
          <button className="close" onClick={() => { setShowForm(false); setEditing(null); }}>✕</button>
          <AdminProductForm product={editing} onSaved={onSaved} />
        </div>
      </div>}
    </div>
  );
}
