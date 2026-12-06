const mongoose = require('mongoose');

// Starts a throwaway in-memory MongoDB (no install needed) and fills it with demo data.
// Used automatically when MONGO_URI is not set. Data resets every time the server restarts.
const startInMemory = async () => {
  let MongoMemoryServer;
  try {
    ({ MongoMemoryServer } = require('mongodb-memory-server'));
  } catch (e) {
    throw new Error('mongodb-memory-server is not installed. Run "npm install" again.');
  }
  console.log('MONGO_URI is not set -> starting a temporary in-memory MongoDB (first run downloads it, this can take a minute)...');
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri('ecommerce_capstone');
  await mongoose.connect(uri);
  console.log('In-memory MongoDB ready. Data will reset when you stop the server.');
  await require('../seed')({ connect: false, exit: false });
  process.on('SIGINT', async () => { await mongod.stop(); process.exit(0); });
};

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  try {
    if (!process.env.MONGO_URI) {
      await startInMemory();
      return;
    }
    const conn = await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    console.error('Fix MONGO_URI in your .env file (or delete the line to use the built-in temporary database).');
    if (!process.env.VERCEL) {
      process.exit(1);
    }
  }
};

module.exports = connectDB;
