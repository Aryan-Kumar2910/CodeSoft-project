import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { email, password });

      // Save user info + token
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('name', res.data.user.name);
      localStorage.setItem('isAdmin', res.data.user.isAdmin); // ✅ save admin flag

      // Go back to home (or admin if you want to redirect admins directly)
      if (res.data.user.isAdmin) {
        nav('/admin');
      } else {
        nav('/');
      }
    } catch (err) {
      console.error('Login error:', err);
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="container" style={{ paddingTop:20 }}>
      <h2>Login</h2>
      <form onSubmit={submit} style={{ maxWidth:420 }}>
        <div style={{ marginBottom:12 }}>
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={e=>setEmail(e.target.value)}
            required
            style={{ width:'100%', padding:8 }}
          />
        </div>
        <div style={{ marginBottom:12 }}>
          <label>Password</label><br />
          <input
            type="password"
            value={password}
            onChange={e=>setPassword(e.target.value)}
            required
            style={{ width:'100%', padding:8 }}
          />
        </div>
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}
