import "server-only";
import { Pool, type QueryResultRow } from "pg";
import { attachDatabasePool } from "@vercel/functions";

// One pool per server instance. Neon's pooled DATABASE_URL (PgBouncer) sits in
// front, and attachDatabasePool lets Vercel Fluid compute close idle clients
// before an instance is suspended.
const globalForDb = globalThis as unknown as { pgPool?: Pool };

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  const pool = new Pool({ connectionString, max: 5, idleTimeoutMillis: 5_000 });
  attachDatabasePool(pool);
  return pool;
}

export function getPool(): Pool {
  // Reuse across hot reloads in dev
  if (!globalForDb.pgPool) globalForDb.pgPool = createPool();
  return globalForDb.pgPool;
}

export async function query<T extends QueryResultRow>(text: string, params: unknown[] = []) {
  const { rows } = await getPool().query<T>(text, params);
  return rows;
}
