import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  const MONGO_URI =
    process.env.MONGO_URI || "mongodb://localhost:27017/scentlux_db";

  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB Error:", (error as Error).message);
    process.exit(1);
  }
};

export default connectDB;
