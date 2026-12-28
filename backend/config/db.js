import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.NODE_ENV === "development"? process.env.MONGO_URI_DEV : process.env.MONGO_URI_PRO);

        console.log('✅ MongoDB connected successfully');
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;