import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import * as schema from "./schema";

// Local SQLite database file. Override with DATABASE_URL=file:./data/app.db
const rawUrl = process.env.DATABASE_URL || "file:./data/app.db";
const dbPath = path.resolve(
  process.cwd(),
  rawUrl.startsWith("file:") ? rawUrl.slice("file:".length) : "./data/app.db"
);

const globalForDb = globalThis as typeof globalThis & {
  __senvoraSqlite?: Database.Database;
};

function createConnection() {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const conn = new Database(dbPath);
  conn.pragma("journal_mode = WAL");
  conn.pragma("foreign_keys = ON");
  return conn;
}

export const sqlite = globalForDb.__senvoraSqlite ?? createConnection();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__senvoraSqlite = sqlite;
}

export const db = drizzle(sqlite, { schema });

// Create / update tables automatically on startup (no manual "push" needed).
migrate(db, { migrationsFolder: path.resolve(process.cwd(), "drizzle") });
