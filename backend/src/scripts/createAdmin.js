const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const plainPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
    const adminData = {
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@xeroxshop.com',
      password: await bcrypt.hash(plainPassword, 10),
      role: 'admin',
      isVerified: true,
      phone: '1234567890'
    };

    const adminExists = await User.findOne({ email: adminData.email });
    if (adminExists) {
      await User.updateOne(
        { _id: adminExists._id },
        { $set: { password: adminData.password, role: 'admin', isVerified: true, name: adminData.name } }
      );
      console.log('Admin account updated successfully');
      process.exit(0);
    }

    const admin = await User.create(adminData);
    console.log('✅ Admin created successfully');
    console.log(`Email: ${admin.email}`);
    console.log(`Password: ${plainPassword}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();
