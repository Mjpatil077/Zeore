import { MongoClient } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  __mongoClientPromise?: Promise<MongoClient>;
};

function getMongoUri() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("Missing MONGODB_URI environment variable.");
  }

  return uri;
}

export async function getDatabase() {
  if (!globalForMongo.__mongoClientPromise) {
    const client = new MongoClient(getMongoUri());
    globalForMongo.__mongoClientPromise = client.connect();
  }

  const connectedClient = await globalForMongo.__mongoClientPromise;
  return connectedClient.db(process.env.MONGODB_DB_NAME || "zeore");
}
