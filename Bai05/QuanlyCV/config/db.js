
const mongoose = require('mongoose');

async function connectDB() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('Chua cau hinh MONGO_URI trong .env');
    }

    const connection = await mongoose.connect(
      process.env.MONGO_URI
    );

    console.log('================================');
    console.log('MongoDB connected successfully');
    console.log('Database:', connection.connection.name);
    console.log('================================');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
}

module.exports = connectDB;
