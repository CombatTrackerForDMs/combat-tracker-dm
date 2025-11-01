import { Router } from "express";
import { Post } from "../db/models/Post.js";

const router = Router();

// GET /api/v1/posts - Get all posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;