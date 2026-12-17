import { MongoClient } from "mongodb";

const g = globalThis as unknown as { mongo?: MongoClient };
export const client = g.mongo ?? new MongoClient(process.env.MONGODB_URI!);
if (process.env.NODE_ENV !== "production") g.mongo = client;
export const db = client.db("CareSync");
