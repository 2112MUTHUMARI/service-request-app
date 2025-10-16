import express from "express";
import cors from "cors";
import { openDb, initDb } from "./database.js";

const app = express();
app.use(cors());
app.use(express.json());

// Initialize DB
initDb();

// ➕ Add a new service request
app.post("/api/request", async (req, res) => {
  const { name, email, service_type, description } = req.body;
  const db = await openDb();
  await db.run(
    "INSERT INTO service_requests (name, email, service_type, description) VALUES (?, ?, ?, ?)",
    [name, email, service_type, description]
  );
  res.json({ message: "Request added successfully!" });
});

// 📋 Get all service requests
app.get("/api/requests", async (req, res) => {
  const db = await openDb();
  const requests = await db.all("SELECT * FROM service_requests");
  res.json(requests);
});

// ✅ Update status
app.put("/api/request/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const db = await openDb();
  await db.run("UPDATE service_requests SET status = ? WHERE id = ?", [status, id]);
  res.json({ message: "Status updated successfully!" });
});

// 🗑️ Delete request
app.delete("/api/request/:id", async (req, res) => {
  const { id } = req.params;
  const db = await openDb();
  await db.run("DELETE FROM service_requests WHERE id = ?", [id]);
  res.json({ message: "Request deleted successfully!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
