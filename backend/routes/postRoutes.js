const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const Post = require("../models/Post");

/* ================================
   CREATE POST (ADMIN ONLY)
================================ */
router.post(
  "/",
  protect,
  admin,
  upload.single("image"),
  async (req, res) => {
    try {
      const post = new Post({
        title: req.body.title,
        content: req.body.content,
        type: req.body.type,
        image: req.file ? req.file.path : null,
      });

      await post.save();

      res.status(201).json({ message: "Post created", post });
    } catch (err) {
      res.status(500).json({ message: "Post creation failed" });
    }
  }
);

/* ================================
   GET ALL POSTS
================================ */
router.get("/", protect, async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch {
    res.status(500).json({ message: "Failed to fetch posts" });
  }
});

/* ================================
   DELETE POST (ADMIN ONLY)
================================ */
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    await post.deleteOne();

    res.json({ message: "Post deleted successfully" });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;
