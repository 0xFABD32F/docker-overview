const express = require('express');
const { fetchTopTracks } = require('../services/lastfm');
const { saveTracks } = require('../services/trackService');
const { LASTFM_API_KEY } = require('../config');

const router = express.Router();

router.get('/top', async (req, res) => {
  if (!LASTFM_API_KEY) {
    return res.status(500).json({ error: 'LASTFM_API_KEY not set' });
  }

  try {
    const tracks = await fetchTopTracks();
    await saveTracks(tracks);
    console.log(tracks);
    res.json(tracks);
  } catch (err) {
    console.error('Error:', err.message);
    res.status(500).json({ error: 'Failed to fetch or save tracks' });
  }
});

module.exports = router;