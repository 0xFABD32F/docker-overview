const Average = require('../models/Average');

async function getAverages() {
  return await Average.find({}, { _id: 0 });
}

module.exports = { getAverages };