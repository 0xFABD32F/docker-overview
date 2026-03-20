const express = require('express');
const { connectDB } = require('./db');
const tracksRouter = require('./routes/tracks');
const { PORT } = require('./config');

const app = express();

app.use('/api', tracksRouter);

async function start() {
  await connectDB();
  app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
}

start();