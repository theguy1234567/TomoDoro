import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

//use existing connection
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { connection: null, promise: null };
}

const ConnectToDb = async () => {
  try {
    console.log("ConnectToDb called ");
    // console.log(MONGO_URI);

    console.log(mongoose.connection.name);

    if (!MONGO_URI) {
      throw new Error("MONGO_URI not configured");
    }

    if (cached.connection && mongoose.connection.readyState === 1) {
      console.log("✅Reusing existing DB connection ");
      return cached.connection;
    }

    // Create new connection promise if none in flight
    if (!cached.promise) {
      cached.promise = mongoose.connect(MONGO_URI, {
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 450000,
      });
    }
    cached.connection = await cached.promise;
    console.log("MongoDB Connected:", mongoose.connection.name);
    return cached.connection;
  } catch (error) {
    console.log("❌ Db connection failed from ConnectToDb", error);
    cached.promise = null;
    cached.connection = null;
    throw error;
  }
};

export default ConnectToDb;
