// src/env.js
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

// Minimal check
if (!process.env.MONGO_URI) {
  // in dev it's fine to have a local fallback; in production require it
  if (process.env.NODE_ENV === 'production') {
    console.error('MONGO_URI is required in production');
    process.exit(1);
  }
}
