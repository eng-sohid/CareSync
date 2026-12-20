import { MongoClient } from "mongodb";

// const g = globalThis as unknown as { mongo?: MongoClient };
// export const client = g.mongo ?? new MongoClient(process.env.MONGODB_URI!);
// if (process.env.NODE_ENV !== "production") g.mongo = client;
// export const db = client.db("CareSync");

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Missing MONGODB_URI environment variable");
}

export const client = new MongoClient(uri, {
  maxPoolSize: 10,
});

const clientPromise = client.connect();

export const db = (await clientPromise).db("CareSync");
