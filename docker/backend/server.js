const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/top', async (req, res) => {
  const apiKey = process.env.LASTFM_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'LASTFM_API_KEY not set' });
  }

  try {
    const response = await axios.get('http://ws.audioscrobbler.com/2.0/', {
      params: {
        method: 'chart.gettoptracks',
        api_key: apiKey,
        format: 'json',
      },
    });

    const tracks = response.data.tracks;
    res.json(tracks);
  } catch (err) {
    console.error('Error fetching from Last.fm', err.message);
    res.status(500).json({ error: 'Failed to fetch top tracks' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
