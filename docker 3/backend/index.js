const express = require('express');
const { connectDB } = require('./db');
const { computeAverages } = require('./loader');
const sensorsRouter = require('./routes/sensors');
const { PORT } = require('./config');
const state = require('./state');

const app = express();

app.use('/api/sensors', sensorsRouter);
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));

async function start() {
  try {
    await connectDB();
    await computeAverages();
    state.isReady = true;
    state.events.emit('ready');
    console.log('Backend is ready and averages are computed.');
  } catch (err) {
    console.error('Startup failed:', err);
  }
}

start();