import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "./env.js";

const connectToMongoDB = async () => {
  const conection = await mongoose.connect(DB_URI);
  if (conection) {
    console.log(`Connected to database in ${NODE_ENV} mode`);
  }
};

export default connectToMongoDB;
