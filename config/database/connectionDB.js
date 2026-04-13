import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.DB_URI);
    console.log(`Database connect successfully : ${conn.connection.host}`);
  } catch (err) {
    console.error(`Database connect Error: ${err.message}`);
    process.exit(1);
  }
};

export default connectDB;
