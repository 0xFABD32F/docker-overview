const axios = require('axios');
const { LASTFM_API_KEY, LASTFM_ENDPOINT } = require('../config');

async function fetchTopTracks() {
  const response = await axios.get(LASTFM_ENDPOINT, {
    params: {
      method: 'chart.gettoptracks',
      api_key: LASTFM_API_KEY,
      format: 'json',
    },
  });

  return response.data.tracks.track.map((track) => ({
    name: track.name,
    artist: track.artist.name,
    playcount: track.playcount,
    url: track.url,
  }));
}

module.exports = { fetchTopTracks };