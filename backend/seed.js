require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const bcrypt = require('bcryptjs');

const seed = async () => {
  await connectDB();

  // create admin
  const adminEmail = 'admin@ecohack.local';
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash('password123', salt);
    admin = new User({ name: 'Admin', email: adminEmail, password: hashed, isAdmin: true });
    await admin.save();
    console.log('Admin user created:', adminEmail, 'password: password123');
  } else {
    console.log('Admin already exists');
  }

  // sample products
  const products = [
    {
      title: 'Upcycled Tote Bag (CHAMKILA)',
      description: 'Handmade tote bag from recycled wrappers.',
      price: 1845,
      oldPrice: 2200,
      category: 'Bags',
      tags: ['upcycled','bag','chamka'],
      images: ['https://via.placeholder.com/600x600?text=Tote+Bag'],
      stock: 12
    },
    {
      title: 'Nanobamboo Toothbrush Pack',
      description: 'Bamboo toothbrush pack, biodegradable.',
      price: 485,
      oldPrice: 595,
      category: 'Lifestyle',
      tags: ['bamboo','toothbrush'],
      images: ['https://via.placeholder.com/600x600?text=Bamboo+Toothbrush'],
      stock: 40
    },
    {
      title: 'Techno Table Organizer',
      description: 'Desk organizer from reclaimed e-waste.',
      price: 795,
      oldPrice: 845,
      category: 'Office',
      tags: ['reclaimed','organizer'],
      images: ['https://via.placeholder.com/600x600?text=Organizer'],
      stock: 8
    }
  ];

  for (const p of products) {
    const exists = await Product.findOne({ title: p.title });
    if (!exists) {
      await new Product(p).save();
      console.log('Inserted product:', p.title);
    } else {
      console.log('Product already exists:', p.title);
    }
  }

  console.log('Seed finished');
  process.exit(0);
};

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
