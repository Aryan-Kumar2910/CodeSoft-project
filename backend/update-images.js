require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');

(async () => {
  await connectDB();
  const updates = [
    {
      title: 'Techno Table Organizer',
      url: 'https://placehold.co/600x600?text=Organizer+Image'
    },
    {
      title: 'Nanobamboo Toothbrush Pack',
      url: 'https://placehold.co/600x600?text=Bamboo+Toothbrush'
    },
    {
      title: 'Upcycled Tote Bag (CHAMKILA)',
      url: 'https://placehold.co/600x600?text=Eco+Bag'
    }
  ];
  for (const u of updates) {
    const p = await Product.findOne({ title: u.title });
    if (p) {
      p.images = [u.url];
      await p.save();
      console.log('Updated:', u.title);
    }
  }
  console.log('Done');
  process.exit(0);
})();
