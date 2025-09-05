import express, { type Request, type Response } from "express";
import cors from "cors"
import Redis from "ioredis";
import mysql from "mysql2/promise";

const app = express();
const PORT = 4000;

app.use(cors())
// Redis client
const redis = new Redis({
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT) || 6379,
});

// MySQL pool
const db = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "blog",
});

// Endpoint: get all posts
app.get("/cache/posts", async (req: Request, res: Response) => {
  try {
    const cached = await redis.get("posts");
    if (cached) {
      return res.json(JSON.parse(cached));
    }

    const [rows] = await db.query("SELECT * FROM posts ORDER BY created_at DESC");
    await redis.set("posts", JSON.stringify(rows), "EX", 60); // cache 60s
    res.json(rows);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoint: get single post
app.get("/cache/posts/:id", async (req: Request, res: Response) => {
  const id = req.params.id;

  try {
    const cached = await redis.get(`post_${id}`);
    if (cached) {
      return res.json(JSON.parse(cached));
    }

    const [rows]: any = await db.query("SELECT * FROM posts WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Post not found" });

    await redis.set(`post_${id}`, JSON.stringify(rows[0]), "EX", 60); // cache 60s
    res.json(rows[0]);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Cache service running on http://localhost:${PORT}`);
});

export default app;