import express from "express";
// import cors from "cors"; // The slide replaces this with manual headers
import postsRouter from "./routes/posts.js";

const app = express();

// app.use(cors()); // This line is replaced by the middleware below in the slide's example
app.use(express.json());

// Add this middleware to handle CORS manually
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
});

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api/v1/posts", postsRouter);

// Original health check from your file, modified to match the slide's example.
app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

export default app;