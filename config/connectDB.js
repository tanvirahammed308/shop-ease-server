import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URL) {
      throw new Error("MongoDB URL not found in .env");
    }

    await mongoose.connect(process.env.MONGO_URL, {
     
    });

    console.log("Database connected successfully");
  } catch (error) {
    console.error(" Database connection failed:", error);
    process.exit(1); 
  }
};

export default connectDB;
