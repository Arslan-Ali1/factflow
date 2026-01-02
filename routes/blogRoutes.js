
const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/blogs
router.get('/', async (req, res) => {
  const blogs = await Blog.find({}).sort({ createdAt: -1 });
  res.json(blogs);
});

// @route   GET /api/blogs/:id
router.get('/:id', async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (blog) res.json(blog);
  else res.status(404).json({ message: 'Blog not found' });
});

// @route   POST /api/blogs
router.post('/', protect, async (req, res) => {
  const { title, content, excerpt, category, author, image, tags, status } = req.body;
  const blog = new Blog({ title, content, excerpt, category, author, image, tags, status });
  const createdBlog = await blog.save();
  res.status(201).json(createdBlog);
});

// @route   PUT /api/blogs/:id
router.put('/:id', protect, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (blog) {
    Object.assign(blog, req.body);
    const updatedBlog = await blog.save();
    res.json(updatedBlog);
  } else {
    res.status(404).json({ message: 'Blog not found' });
  }
});

// @route   DELETE /api/blogs/:id
router.delete('/:id', protect, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (blog) {
    await blog.deleteOne();
    res.json({ message: 'Blog removed' });
  } else {
    res.status(404).json({ message: 'Blog not found' });
  }
});

module.exports = router;
