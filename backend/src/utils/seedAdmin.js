/**
 * Admin Seed Script
 * Creates the admin account using credentials from .env
 * Run once: node src/utils/seedAdmin.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const ADMIN_EMAIL    = process.env.ADMIN_EMAIL    || 'admin@rathnafence.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@2026!';
const ADMIN_PHONE    = process.env.ADMIN_PHONE    || '9999900000';

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Dynamically require the model AFTER mongoose connects
    const User = require('../models/User');

    // Check if admin already exists
    const existing = await User.findOne({ email: ADMIN_EMAIL });
    if (existing) {
      if (existing.role !== 'admin') {
        existing.role = 'admin';
        await existing.save();
        console.log(`✅ Existing user upgraded to admin: ${ADMIN_EMAIL}`);
      } else {
        console.log(`ℹ️  Admin already exists: ${ADMIN_EMAIL} — no changes made.`);
      }
      await mongoose.disconnect();
      return;
    }

    // Create admin user
    const admin = new User({
      firstName: 'Rathna',
      lastName:  'Admin',
      email:     ADMIN_EMAIL,
      phone:     ADMIN_PHONE,
      password:  ADMIN_PASSWORD,
      role:      'admin',
      isActive:  true,
    });

    await admin.save();
    console.log('✅ Admin account created successfully!');
    console.log(`   Email   : ${ADMIN_EMAIL}`);
    console.log(`   Password: ${ADMIN_PASSWORD}`);
    console.log('   ⚠️  Change the password after first login.');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
  }
}

seed();
