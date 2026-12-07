import { MongoClient } from 'mongodb';
import { env } from '../src/shared/config/env';

if (!env.MONGODB_URI) throw new Error('MONGODB_URI is required.');
const client = new MongoClient(env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

async function main() {
  try {
    await client.connect();
    const database = client.db(env.MONGODB_DATABASE);
    // Never delete existing leads automatically. A failed unique index build
    // requires a deliberate data review before retrying this deployment step.
    await database.collection('waitlist').createIndex({ email: 1 }, { unique: true, name: 'waitlist_email_unique' });
    await database.collection('b2b_leads').createIndex(
      { email: 1, businessName: 1, createdAt: -1 },
      { name: 'business_recent_enquiry', collation: { locale: 'en', strength: 2 } },
    );
    console.info('Database indexes are ready.');
  } finally {
    await client.close();
  }
}

main().catch(() => {
  console.error('Index setup failed. Check configuration, permissions, and duplicate waitlist emails. No records were deleted.');
  process.exitCode = 1;
});
