const mongoose = require('mongoose');
const { MONGO_URI } = process.env;

const DB_URL = MONGO_URI;

mongoose
  .connect(DB_URL)
  .then(() => {
    console.log('MongoDB connected successfully');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
