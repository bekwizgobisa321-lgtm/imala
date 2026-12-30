import dns from "node:dns";
import mongoose from "mongoose";

// Use this network's DNS if it works. If it can't find Atlas, try public DNS.
async function chooseDns(uri: string) {
  if (!uri.startsWith("mongodb+srv://")) return;
  const record = `_mongodb._tcp.${new URL(uri).hostname}`;
  try {
    await dns.promises.resolveSrv(record);
  } catch {
    console.log("This network's DNS can't find Atlas, trying public DNS...");
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }
}

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing. Add it to server/.env");

  await chooseDns(uri);
  // Give up after 10 seconds instead of waiting silently
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
}

// 1 means "connected"
export const isDatabaseConnected = () => mongoose.connection.readyState === 1;
