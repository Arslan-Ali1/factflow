
const mongoose = require('mongoose');

const blogSchema = mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  excerpt: { type: String, required: true },
  category: { type: String, required: true },
  author: { type: String, required: true },
  image: { type: String, required: true },
  status: { type: String, enum: ['Published', 'Draft'], default: 'Published' },
  tags: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);
