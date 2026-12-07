import { MongoClient } from 'mongodb';
import { env } from '@/shared/config/env';

const databaseState = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

/** Connect on first use, reuse the pool, and allow retry after connection failure. */
export async function getDatabase() {
  if (!env.MONGODB_URI) throw new Error('MONGODB_URI is required for database operations.');
  if (!databaseState.mongoClientPromise) {
    const client = new MongoClient(env.MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 15000,
    });
    databaseState.mongoClientPromise = client.connect().catch(async (error: unknown) => {
      databaseState.mongoClientPromise = undefined;
      await client.close().catch(() => undefined);
      throw error;
    });
  }
  const client = await databaseState.mongoClientPromise;
  return client.db(env.MONGODB_DATABASE);
}
