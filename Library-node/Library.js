// Library.js
var mongoose = require('mongoose');
var LibrarySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  numberOfPages: {
    type: Number,
    required: true,
    min: 1,
    validate: {
      validator: Number.isInteger,
      message: 'Number of pages must be a whole number'
    }
  },
  publishDate: {
    type: Date,
    required: true
  },
  cover: {
    type: String //Base64 Encoded
  }
});
mongoose.model('Library', LibrarySchema);

module.exports = mongoose.model('Library');
