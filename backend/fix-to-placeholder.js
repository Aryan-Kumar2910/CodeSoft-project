require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');

(async ()=>{
  await connectDB();
  const products = await Product.find({});
  for (const p of products) {
    p.images = p.images && p.images.length ? p.images.map(()=> 'https://via.placeholder.com/600x600?text=No+Image') : ['https://via.placeholder.com/600x600?text=No+Image'];
    await p.save();
    console.log('Updated', p.title);
  }
  console.log('Done'); process.exit(0);
})();
