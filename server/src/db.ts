import dns from "node:dns";
import mongoose from "mongoose";

// Use public DNS so Node's SRV lookup isn't refused by your router/ISP
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing. Add it to server/.env");

  // Give up after 10 seconds instead of waiting silently
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
}

// 1 means "connected"
export const isDatabaseConnected = () => mongoose.connection.readyState === 1;
