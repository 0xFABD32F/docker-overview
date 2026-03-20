const Track = require('../models/Track');

async function saveTracks(tracks) {
  await Track.insertMany(tracks);
  console.log(`${tracks.length} tracks saved to MongoDB`);
}

module.exports = { saveTracks };