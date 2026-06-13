const mongoose = require('mongoose');

const connectDB = async () => {
  const { MONGO_URI, MONGO_URI_DIRECT } = process.env;

  if (!MONGO_URI) {
    throw new Error('MONGO_URI is not defined in .env');
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected successfully using MONGO_URI');
    return;
  } catch (error) {
    console.error('MongoDB connection error using MONGO_URI:', error.message);

    if (MONGO_URI_DIRECT) {
      console.log('Attempting fallback connection using MONGO_URI_DIRECT...');
      try {
        await mongoose.connect(MONGO_URI_DIRECT);
        console.log('MongoDB connected successfully using MONGO_URI_DIRECT');
        return;
      } catch (directError) {
        console.error('MongoDB connection error using MONGO_URI_DIRECT:', directError.message);
      }
    }

    process.exit(1);
  }
};

module.exports = connectDB;