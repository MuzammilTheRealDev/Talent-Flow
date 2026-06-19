import mongoose from "mongoose";

const connectDB = async () => {
    const uri = process.env.MONOGO_URI;
    if (!uri) {
        console.warn("MONGO URI is not set in .env; Skipping database connection");
    }
    try {
        await mongoose.connect(uri);
        console.log("DB connected successfully");
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message);
    }
}

export default connectDB;