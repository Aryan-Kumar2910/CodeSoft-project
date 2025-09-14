import React from 'react';
import './Footer.css';

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h4>EcoHack</h4>
          <p>Upcycled goods for a greener planet.</p>
        </div>
        <div>
          <h5>Shop</h5>
          <ul>
            <li>Decor</li>
            <li>Lifestyle</li>
            <li>Kids</li>
          </ul>
        </div>
        <div>
          <h5>About</h5>
          <ul>
            <li>Impact</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
