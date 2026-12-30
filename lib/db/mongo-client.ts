import 'server-only';

import { Db, MongoClient } from 'mongodb';

type MongoClientCache = {
  client: MongoClient | null;
  promise: Promise<MongoClient> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var mongoClientCache: MongoClientCache | undefined;
}

const cached: MongoClientCache = global.mongoClientCache ?? { client: null, promise: null };
global.mongoClientCache = cached;

function getDatabaseUrl(): string {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error('Missing DATABASE_URL environment variable.');
  return databaseUrl;
}

/** Native driver cache used by Better Auth's official MongoDB adapter. */
export async function getMongoClient(): Promise<MongoClient> {
  if (cached.client) return cached.client;

  if (!cached.promise) {
    cached.promise = new MongoClient(getDatabaseUrl(), {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    }).connect();
  }

  try {
    cached.client = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.client;
}

export async function getApplicationDatabase(): Promise<Db> {
  const client = await getMongoClient();
  return client.db();
}
