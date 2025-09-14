// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero(){
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-left">
          <h1>Buy beautiful products made from recycled materials</h1>
          <p className="subtitle">Support local artisans and reduce waste — shop for upcycled, sustainable goods.</p>

          <div className="hero-cta">
            <input className="hero-search" placeholder="Search products, materials, or collections" />
            <Link to="/shop" className="btn hero-btn">Shop Collections</Link>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <img src="/eco-hero.jpg" alt="Eco Hero" />
          </div>
        </div>
      </div>
    </section>
  );
}
