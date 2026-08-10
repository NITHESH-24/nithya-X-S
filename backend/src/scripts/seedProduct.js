const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

const products = [
  {
    name: 'Premium Ballpoint Pen',
    brand: 'Parker',
    description: 'Smooth writing ballpoint pen with ergonomic grip',
    price: 99,
    quantity: 100,
    category: 'stationery',
    subCategory: 'pens',
    images: ['https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80'],
    lowStockThreshold: 10
  },
  {
    name: 'A4 Printer Paper (500 sheets)',
    brand: 'JK Copier',
    description: 'High quality A4 paper perfect for printing',
    price: 299,
    quantity: 50,
    category: 'stationery',
    subCategory: 'paper',
    images: ['https://stationers.pk/cdn/shop/products/Packof5PaperRim_A4PaperRim70gm_DoubleAPaperReam_OriginalPaperReamA470gm_AAPaperRim_4.jpg?v=1677751846'],
    lowStockThreshold: 5
  },
  {
    name: 'Stapler with Staples',
    brand: 'Kangaro',
    description: 'Heavy duty stapler with 1000 staples',
    price: 149,
    quantity: 30,
    category: 'office-supplies',
    subCategory: 'staplers',
    images: ['https://content.etilize.com/Original/1045600551.jpg'],
    lowStockThreshold: 5
  },
  {
    name: 'Oxford Notebook A4',
    brand: 'Oxford',
    description: '200 pages ruled notebook with hard cover',
    price: 199,
    quantity: 40,
    category: 'stationery',
    subCategory: 'notebooks',
    images: ['https://www.staples-3p.com/s7/is/image/Staples/sp160878806_sc7?hei=800&wid=800'],
    lowStockThreshold: 5
  },
  {
    name: 'Pilot Gel Pen (Pack of 5)',
    brand: 'Pilot',
    description: 'Smooth gel pens in 5 colors',
    price: 249,
    quantity: 25,
    category: 'stationery',
    subCategory: 'pens',
    images: ['https://images.unsplash.com/photo-1583484963223-7fe1b5c0b7e1?w=400'],
    lowStockThreshold: 5
  },
  {
    name: 'Post-it Notes (Pack of 3)',
    brand: '3M',
    description: 'Self-stick notes in 3 sizes',
    price: 129,
    quantity: 35,
    category: 'office-supplies',
    subCategory: 'notes',
    images: ['https://images.unsplash.com/photo-1586967271730-8feafdc2a8f4?w=400'],
    lowStockThreshold: 5
  },
  {
    name: 'File Folders (Pack of 10)',
    brand: 'Kangaro',
    description: 'Colorful file folders for organization',
    price: 179,
    quantity: 20,
    category: 'office-supplies',
    subCategory: 'folders',
    images: ['https://images.unsplash.com/photo-1586967271730-8feafdc2a8f4?w=400'],
    lowStockThreshold: 5
  },
  {
    name: 'Drawing Sketchbook A3',
    brand: 'Artline',
    description: '100 pages premium drawing paper',
    price: 299,
    quantity: 15,
    category: 'art-supplies',
    subCategory: 'sketchbooks',
    images: ['https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400'],
    lowStockThreshold: 3
  },
  {
    name: 'USB Flash Drive 64GB',
    brand: 'SanDisk',
    description: 'High speed USB 3.0 flash drive',
    price: 599,
    quantity: 10,
    category: 'technology',
    subCategory: 'storage',
    images: ['https://images.unsplash.com/photo-1586967271730-8feafdc2a8f4?w=400'],
    lowStockThreshold: 2
  },
  {
    name: 'Whiteboard Markers (Pack of 4)',
    brand: 'Deko',
    description: 'Dry erase markers in 4 colors',
    price: 149,
    quantity: 20,
    category: 'office-supplies',
    subCategory: 'markers',
    images: ['https://images.unsplash.com/photo-1583484963223-7fe1b5c0b7e1?w=400'],
    lowStockThreshold: 4
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert new products
    await Product.insertMany(products);
    console.log(`✅ ${products.length} products seeded successfully`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
