const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: { type: String, required: true },
  body: { type: String, required: true },
  tags: [String], // Optional tags
  likes: { type: Number, default: 0 }, // For "reactions" metadata
  views: { type: Number, default: 0 }, // For "views" metadata
}, { timestamps: true });

module.exports = mongoose.model('Post', PostSchema);