// backend/fix-images.js
require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');

const BACKEND = (process.env.MONGO_URI && process.env.MONGO_URI.length) ? (process.env.BACKEND_ORIGIN || 'http://localhost:5000') : 'http://localhost:5000';

(async () => {
  try {
    await connectDB();
    const products = await Product.find({});
    console.log('Products found:', products.length);
    for (const p of products) {
      if (Array.isArray(p.images) && p.images.length) {
        const updated = p.images.map(img => {
          if (!img) return img;
          if (img.startsWith('http')) return img;
          // if it already starts with /uploads, prefix backend origin
          if (img.startsWith('/')) return `${BACKEND}${img}`;
          return img;
        });
        p.images = updated;
        await p.save();
        console.log('Updated product:', p.title);
      }
    }
    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
