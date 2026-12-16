
import 'dotenv/config';
import mongoose from 'mongoose';
import Product from './models/Product.js';

const sampleProducts = [
  {
    name: 'Samsung Galaxy Smartphone',
    category: 'Smartphones',
    description: 'Explore our Samsung smartphone range. Contact us to confirm available models and current pricing.',
    priceOnRequest: true,
    availability: 'in_stock',
    featured: true
  },
  {
    name: 'Apple iPhone',
    category: 'Smartphones',
    description: 'Looking for an iPhone? Contact Kelly & Kings Tech to enquire about available models.',
    priceOnRequest: true,
    availability: 'in_stock',
    featured: true
  },
  {
    name: 'Wireless Bluetooth Earbuds',
    category: 'Audio',
    description: 'Wireless audio accessories. Contact us to confirm available options.',
    priceOnRequest: true,
    availability: 'in_stock',
    featured: true
  },
  {
    name: 'Smart Watch',
    category: 'Smartwatches',
    description: 'Explore smartwatches and wearable technology. Enquire for availability.',
    priceOnRequest: true,
    availability: 'in_stock',
    featured: false
  },
  {
    name: 'Phone Charging Accessories',
    category: 'Accessories',
    description: 'Enquire about charging cables, adapters and other phone accessories.',
    priceOnRequest: true,
    availability: 'in_stock',
    featured: false
  }
];

async function seed() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is missing from your .env file');
    }

    await mongoose.connect(process.env.MONGODB_URI);

    // Remove only existing sample products created by this script.
   await Product.deleteMany({
  name: { $in: sampleProducts.map(product => product.name) }
});

await Product.insertMany(sampleProducts);

    await Product.insertMany(
      sampleProducts.map(product => ({
        ...product,
        images: [],
        seedTag: 'kk-demo'
      }))
    );

    console.log('Demo products inserted successfully.');
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
