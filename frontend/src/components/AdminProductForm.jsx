// src/components/AdminProductForm.jsx
import React, { useEffect, useRef, useState } from 'react';
import API, { BACKEND_ORIGIN } from '../api';

export default function AdminProductForm({ product = null, onSaved }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [stock, setStock] = useState(0);
  const [imagesPreview, setImagesPreview] = useState([]); // local preview urls
  const [uploadFiles, setUploadFiles] = useState([]); // File objects to upload
  const [saving, setSaving] = useState(false);
  const inputRef = useRef();

  useEffect(() => {
    if (product) {
      setTitle(product.title || '');
      setDescription(product.description || '');
      setPrice(product.price || '');
      setOldPrice(product.oldPrice || '');
      setCategory(product.category || '');
      setTags((product.tags || []).join(','));
      setStock(product.stock || 0);
      // show existing images as preview URLs
      setImagesPreview((product.images || []).map(img => img.startsWith('http') ? img : `${BACKEND_ORIGIN}${img}`));
    } else {
      reset();
    }
  }, [product]);

  const reset = () => {
    setTitle(''); setDescription(''); setPrice(''); setOldPrice(''); setCategory(''); setTags(''); setStock(0);
    setImagesPreview([]); setUploadFiles([]);
    if (inputRef.current) inputRef.current.value = null;
  };

  const onFiles = (e) => {
    const files = Array.from(e.target.files || []);
    setUploadFiles(files);
    // create local preview URLs
    const urls = files.map(f => URL.createObjectURL(f));
    setImagesPreview(urls);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!title || !price) { alert('Title and price required'); return; }

    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('title', title);
      fd.append('description', description);
      fd.append('price', price);
      if (oldPrice) fd.append('oldPrice', oldPrice);
      if (category) fd.append('category', category);
      if (tags) fd.append('tags', tags);
      fd.append('stock', stock);

      // if editing and no new files selected, we allow leaving images unchanged by not attaching files
      if (uploadFiles && uploadFiles.length) {
        uploadFiles.forEach(f => fd.append('images', f));
      }

      let res;
      if (product && product._id) {
        // edit existing
        res = await API.put(`/products/${product._id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        // create
        res = await API.post('/products', fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      alert('Saved');
      if (onSaved) onSaved(res.data);
      reset();
    } catch (err) {
      console.error(err);
      alert('Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="admin-product-form">
      <h3>{product ? 'Edit product' : 'Add product'}</h3>

      <label>Title</label>
      <input value={title} onChange={e=>setTitle(e.target.value)} required />

      <label>Description</label>
      <textarea value={description} onChange={e=>setDescription(e.target.value)} rows={4} />

      <div style={{ display:'flex', gap:8 }}>
        <div style={{ flex:1 }}>
          <label>Price</label>
          <input type="number" value={price} onChange={e=>setPrice(e.target.value)} required />
        </div>
        <div style={{ width:140 }}>
          <label>Old price</label>
          <input type="number" value={oldPrice} onChange={e=>setOldPrice(e.target.value)} />
        </div>
      </div>

      <label>Category</label>
      <input value={category} onChange={e=>setCategory(e.target.value)} placeholder="e.g. accessories" />

      <label>Tags (comma separated)</label>
      <input value={tags} onChange={e=>setTags(e.target.value)} placeholder="plastic,wood,bamboo" />

      <label>Stock</label>
      <input type="number" value={stock} onChange={e=>setStock(Number(e.target.value))} />

      <label>Images (you can add multiple)</label>
      <input ref={inputRef} type="file" multiple accept="image/*" onChange={onFiles} />

      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginTop:8 }}>
        {imagesPreview.map((u,i)=>(
          <div key={i} style={{ width:100, height:80, overflow:'hidden', borderRadius:6, background:'#fff', boxShadow:'0 6px 18px rgba(0,0,0,0.06)' }}>
            <img src={u} alt="preview" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
          </div>
        ))}
      </div>

      <div style={{ marginTop:12 }}>
        <button className="btn" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save product'}</button>
        <button type="button" className="btn" style={{ marginLeft:8, background:'#999' }} onClick={reset}>Reset</button>
      </div>
    </form>
  );
}
