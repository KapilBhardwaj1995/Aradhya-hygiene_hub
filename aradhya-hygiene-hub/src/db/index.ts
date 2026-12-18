import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

const missingDb = () => {
  throw new Error("DATABASE_URL is required");
};

export const pool = databaseUrl
  ? (globalForDb.__arenaNextJsPostgresqlPool ?? new Pool({ connectionString: databaseUrl }))
  : (new Proxy({} as Pool, { get: missingDb }) as Pool);

if (databaseUrl && process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool as Pool;
}

export const db = databaseUrl
  ? drizzle(pool)
  : (new Proxy({} as ReturnType<typeof drizzle>, { get: missingDb, apply: missingDb }) as ReturnType<typeof drizzle>);
