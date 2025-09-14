import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function CartPage(){
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [shipping, setShipping] = useState({ name:'', address:'', city:'', phone:'' });

  useEffect(()=>{ load(); },[]);

  const load = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      const local = JSON.parse(localStorage.getItem('cart') || '[]');
      setCart({ items: local });
      setLoading(false);
      return;
    }
    try {
      const res = await API.get('/cart');
      setCart(res.data || { items: [] });
    } catch(err) { console.error(err); }
    setLoading(false);
  };

  const updateQty = async (productId, qty) => {
    const token = localStorage.getItem('token');
    if (!token) {
      const local = JSON.parse(localStorage.getItem('cart') || '[]');
      const idx = local.findIndex(i => i._id === productId);
      if (idx > -1) { local[idx].qty = qty; localStorage.setItem('cart', JSON.stringify(local)); setCart({ items: local }); }
      return;
    }
    await API.post('/cart', { productId, qty });
    load();
  };

  const remove = async (productId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      const local = JSON.parse(localStorage.getItem('cart') || '[]').filter(i=>i._id !== productId);
      localStorage.setItem('cart', JSON.stringify(local));
      setCart({ items: local }); return;
    }
    await API.delete(`/cart/${productId}`);
    load();
  };

  const checkout = async (method='mock') => {
    const token = localStorage.getItem('token');
    if (!token) { alert('Please login to checkout'); return; }

    try {
      await API.post('/orders', { shippingAddress: shipping });
      alert('Order placed! (mock)');
      window.location.href = '/';
    } catch (err) { console.error(err); alert('Checkout failed'); }
  };

  const items = cart.items || [];
  const total = items.reduce((s,i) => s + (i.qty || 1) * (i.price || i.product?.price || 0), 0);
  
  if (loading) return <div className="container" style={{ paddingTop:20 }}>Loading cart...</div>;

  return (
    <div className="container" style={{ paddingTop:20 }}>
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty — <Link to="/shop">shop now</Link>.</p>
      ) : (
        <>
          <div style={{ display:'grid', gap:10 }}>
            {items.map(it => (
              <div key={it.product?._id || it._id} style={{ display:'flex', gap:12, alignItems:'center', background:'#fff', padding:10, borderRadius:8 }}>
                <img src={it.image || it.images?.[0] || 'https://placehold.co/120x80'} alt="" style={{ width:100, height:80, objectFit:'cover', borderRadius:6 }} />
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700 }}>{it.title || it.product?.title}</div>
                  <div style={{ color:'#666' }}>₹{it.price || it.product?.price}</div>
                </div>
                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <input type="number" min="1" value={it.qty || 1} onChange={(e)=> updateQty(it.product?._id || it._id, Number(e.target.value))} style={{ width:60, padding:6 }} />
                  <button onClick={() => remove(it.product?._id || it._id)} className="btn small" style={{ background:'#c0392b' }}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop:20, display:'flex', justifyContent:'space-between', alignItems:'center', gap:12 }}>
            <div style={{ flex:1 }}>
              <h3>Shipping details</h3>
              <div style={{ display:'grid', gap:8, maxWidth:420 }}>
                <input placeholder="Full name" value={shipping.name} onChange={e=>setShipping({...shipping, name:e.target.value})} />
                <input placeholder="Address" value={shipping.address} onChange={e=>setShipping({...shipping, address:e.target.value})} />
                <input placeholder="City" value={shipping.city} onChange={e=>setShipping({...shipping, city:e.target.value})} />
                <input placeholder="Phone" value={shipping.phone} onChange={e=>setShipping({...shipping, phone:e.target.value})} />
              </div>
            </div>

            <div style={{ minWidth:240, padding:12, background:'#fff', borderRadius:10 }}>
              <div style={{ fontWeight:700, marginBottom:8 }}>Order summary</div>
              <div style={{ display:'flex', justifyContent:'space-between' }}><div>Subtotal</div><div>₹{total}</div></div>
              <div style={{ display:'flex', justifyContent:'space-between' }}><div>Shipping</div><div>₹0</div></div>
              <hr />
              <div style={{ display:'flex', justifyContent:'space-between', fontWeight:700 }}><div>Total</div><div>₹{total}</div></div>
              <div style={{ marginTop:12 }}>
                <button className="btn" onClick={()=>checkout('mock')}>Pay (mock)</button>
                <button className="btn" onClick={()=>checkout('cod')} style={{ marginLeft:8, background:'#333' }}>Cash on delivery</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
