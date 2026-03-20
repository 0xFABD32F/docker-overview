const mongoose = require('mongoose');

const averageSchema = new mongoose.Schema({
  road_id:   String,
  avg_speed: Number,
  lat:       Number,
  lng:       Number,
});

module.exports = mongoose.model('Average', averageSchema);