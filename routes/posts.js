const express = require('express');
const Post = require('../models/Post');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

// GET ALL POSTS (The Feed)
// Supports Pagination: ?page=1&limit=10
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  
  try {
    const posts = await Post.find()
      .populate('user', 'username profileImage') // Get author details
      .sort({ createdAt: -1 }) // Newest first
      .skip((page - 1) * limit)
      .limit(limit);
      
    const total = await Post.countDocuments();
    
    res.json({
      posts,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total
    });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// CREATE POST
router.post('/', authMiddleware, async (req, res) => {
  const { title, body, tags } = req.body;
  
  // Basic validation
  if (!title || !body) {
    return res.status(400).json({ message: 'Title and Body are required' });
  }

  try {
    const newPost = new Post({
      user: req.user.id,
      title,
      body,
      tags: tags || [] // Optional tags
    });
    
    const post = await newPost.save();
    // Populate user info immediately for the frontend to display without refresh
    await post.populate('user', 'username profileImage'); 
    
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// GET SINGLE POST (For Detail Screen)
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('user', 'username email');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    
    // Simulate incrementing views
    post.views += 1;
    await post.save();
    
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;