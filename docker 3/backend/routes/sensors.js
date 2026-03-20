const express = require('express');
const { getAverages } = require('../services/averageService');
const state = require('../state');

const router = express.Router();

// GET /api/sensors/averages (Server-Sent Events)
router.get('/averages', async (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  const sendData = async () => {
    try {
      const averages = await getAverages();
      res.write(`data: ${JSON.stringify(averages)}\n\n`);
    } catch (err) {
      res.write(`data: ${JSON.stringify({ error: 'Failed to get averages' })}\n\n`);
    }
    res.end();
  };

  if (state.isReady) {
    sendData();
  } else {
    // Wait for the ready event
    state.events.once('ready', sendData);
    
    // Cleanup listener if client disconnects early
    req.on('close', () => {
      state.events.removeListener('ready', sendData);
    });
  }
});

module.exports = router;