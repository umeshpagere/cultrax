require('dotenv').config();
const connectDB = require('../config/db');
const seedDatabase = require('../seed/seedRunner');

(async () => {
  try {
    await connectDB();
    const summary = await seedDatabase();
    console.log('Seed complete:', summary);
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
})();


