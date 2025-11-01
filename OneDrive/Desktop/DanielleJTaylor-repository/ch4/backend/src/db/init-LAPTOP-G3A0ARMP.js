import mongoose from "mongoose";

export async function initDb(url) {
  const mongoUrl = url || process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/blog";
  mongoose.set("strictQuery", true);
  await mongoose.connect(mongoUrl);
  console.log("✅ connected to MongoDB:", mongoUrl);
  return mongoose.connection;
}
