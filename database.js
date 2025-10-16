import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

// Proper __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const openDb = async () => {
  // Ensure folder exists
  const dbPath = path.join(__dirname, "service_request.db");
  return open({
    filename: dbPath,
    driver: sqlite3.Database
  });
};

export const initDb = async () => {
  const db = await openDb();
  await db.exec(`
    CREATE TABLE IF NOT EXISTS service_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      service_type TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'Pending'
    )
  `);
  console.log("✅ Database initialized at " + path.join(__dirname, "service_request.db"));
};

