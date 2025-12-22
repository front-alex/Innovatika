import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// Use the provided connection string directly if env var is not set
const connectionString = process.env.DATABASE_URL || "postgresql://postgres:qwerty@db.pxwwqkoerrzydnhstfkm.supabase.co:5432/postgres?sslmode=require";

export const pool = new Pool({ 
  connectionString,
  ssl: { rejectUnauthorized: false }
});
export const db = drizzle(pool, { schema });
