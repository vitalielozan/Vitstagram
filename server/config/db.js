import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      dbName: 'social-app_db',
    });
    console.log('MongoDB connected successfully!');
  } catch (error) {
    console.log('MongoDB connecting error:', error);
    process.emit(1);
  }
};
