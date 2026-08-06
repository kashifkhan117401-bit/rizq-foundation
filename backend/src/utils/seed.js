require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Campaign = require('../models/Campaign');

const run = async () => {
  await connectDB();

  const existingAdmin = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!existingAdmin) {
    await User.create({
      name: 'Rizq Admin',
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: 'admin',
    });
    console.log(`Admin created: ${process.env.ADMIN_EMAIL}`);
  } else {
    console.log('Admin already exists, skipping.');
  }

  const campaignCount = await Campaign.countDocuments();
  if (campaignCount === 0) {
    await Campaign.insertMany([
      {
        title: 'Ramzan Ration Drive',
        slug: 'ramzan-ration-drive',
        category: 'food',
        shortDescription: 'Provide monthly ration packs to families in need during Ramzan.',
        description:
          'Every Ramzan, thousands of families struggle to put food on the table. Your donation provides a full ration pack (flour, rice, oil, pulses, dates) to a family for one month.',
        goalAmount: 2000000,
        raisedAmount: 450000,
        isFeatured: true,
      },
      {
        title: 'Clean Water for Villages',
        slug: 'clean-water-for-villages',
        category: 'water',
        shortDescription: 'Install hand pumps and water filtration units in rural Sindh.',
        description:
          'Access to clean water remains a challenge in many rural areas. This campaign funds hand pumps and filtration units for villages lacking safe drinking water.',
        goalAmount: 1500000,
        raisedAmount: 300000,
        isFeatured: true,
      },
      {
        title: 'Orphan Education Support',
        slug: 'orphan-education-support',
        category: 'orphan_care',
        shortDescription: 'School fees, books, and uniforms for orphaned children.',
        description:
          'We support orphaned children with school enrollment, tuition fees, books, and uniforms so they can continue their education with dignity.',
        goalAmount: 1000000,
        raisedAmount: 620000,
        isFeatured: false,
      },
    ]);
    console.log('Sample campaigns seeded.');
  } else {
    console.log('Campaigns already exist, skipping.');
  }

  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
