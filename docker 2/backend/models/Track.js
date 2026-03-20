const mongoose = require('mongoose');

const trackSchema = new mongoose.Schema({
  name: String,
  artist: String,
  playcount: String,
  url: String
});

module.exports = mongoose.model('Track', trackSchema);