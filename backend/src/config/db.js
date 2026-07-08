import mongoose from "mongoose";
import { Env } from "../utils/env.js";

export const db = async () => {
  try {
    const conn = await mongoose.connect(Env.MONGO_URL);
    console.log(`Database Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    process.exit(1);
  }
};
