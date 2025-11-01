import express from "express";
import bodyParser from "body-parser";
import { postsRoutes } from "./routes/posts.js";
import { userRoutes } from "./routes/users.js"; // Only if you’re adding login/signup

const app = express();
app.use(bodyParser.json());

// --- CORS setup for Vite frontend ---
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  next();
});

// --- API routes ---
app.use("/api/v1/posts", postsRoutes);
app.use("/api/v1/user", userRoutes); // login/signup if you have them

// Health check
app.get("/api/v1/health", (req, res) => res.json({ status: "ok" }));

export default app;
