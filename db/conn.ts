import dotenv from "dotenv";
import { MongoClient } from "mongodb";

dotenv.config();

const connectionStr = process.env.MONGO_URI || "";

const client = new MongoClient(connectionStr);

let conn;

try {
  conn = await client.connect();
  console.log("MongoDB Connected...");
} catch (err) {
  console.error(err);
  process.exit(1);
}

let db = conn.db("test_db");

export default db;