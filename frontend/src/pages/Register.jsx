// src/pages/Register.jsx
import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', { name, email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('name', res.data.user.name);
      localStorage.setItem('isAdmin', res.data.user.isAdmin);
      alert('Registered successfully!');
      nav('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className="container" style={{ paddingTop:20 }}>
      <h2>Register</h2>
      <form onSubmit={submit} style={{ maxWidth:420 }}>
        <div style={{ marginBottom:12 }}>
          <label>Name</label><br />
          <input value={name} onChange={e=>setName(e.target.value)} required style={{ width:'100%', padding:8 }} />
        </div>
        <div style={{ marginBottom:12 }}>
          <label>Email</label><br />
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required style={{ width:'100%', padding:8 }} />
        </div>
        <div style={{ marginBottom:12 }}>
          <label>Password</label><br />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required style={{ width:'100%', padding:8 }} />
        </div>
        <button className="btn" type="submit">Register</button>
      </form>
    </div>
  );
}
