const fs = require('fs');
const { parse } = require('csv-parse');
const Average = require('./models/Average');
const { CSV_PATH, LOCATIONS_PATH } = require('./config');

function isValidNumber(value) {
  const num = parseFloat(value);
  return !isNaN(num) && isFinite(num);
}

async function loadLocations() {
  const locations = {};

  await new Promise((resolve, reject) => {
    fs.createReadStream(LOCATIONS_PATH)
      .pipe(parse({
        columns: false,   // no headers in this file
        trim: true
      }))
      .on('data', (row) => {
        // row = ['400001', '37.364085', '-121.901149']
        const id  = String(row[0]);
        const lat = parseFloat(row[1]);
        const lng = parseFloat(row[2]);

        if (isValidNumber(lat) && isValidNumber(lng)) {
          locations[id] = { lat, lng };
        }
      })
      .on('end', resolve)
      .on('error', reject);
  });

  console.log(`${Object.keys(locations).length} sensor locations loaded`);
  return locations;
}

async function computeAverages() {
  try {
    const count = await Average.countDocuments();
    if (count > 0) {
      console.log(`Averages already exist (${count} records), skipping...`);
      return;
    }

    if (!fs.existsSync(CSV_PATH)) throw new Error(`CSV not found at ${CSV_PATH}`);
    if (!fs.existsSync(LOCATIONS_PATH)) throw new Error(`Locations not found at ${LOCATIONS_PATH}`);

    console.log('Computing averages from CSV...');

    const accumulator = {};

    await new Promise((resolve, reject) => {
      fs.createReadStream(CSV_PATH)
        .pipe(parse({
          columns: true,   // first row is headers (sensor IDs)
          trim: true
        }))
        .on('data', (row) => {
          // first column header is empty string "" — skip it
          const { '': timestamp, ...roads } = row;

          Object.entries(roads).forEach(([road_id, speed]) => {
            if (!isValidNumber(speed)) return;

            const id = String(road_id); // keep as string to match locations

            if (!accumulator[id]) {
              accumulator[id] = { total: 0, count: 0 };
            }
            accumulator[id].total += parseFloat(speed);
            accumulator[id].count += 1;
          });
        })
        .on('end', resolve)
        .on('error', reject);
    });

    console.log(`CSV parsed — ${Object.keys(accumulator).length} roads found`);

    const locations = await loadLocations();

    const averages = Object.entries(accumulator)
      .map(([road_id, { total, count }]) => ({
        road_id,
        avg_speed: Math.round((total / count) * 10) / 10,
        lat:       locations[road_id]?.lat || null,
        lng:       locations[road_id]?.lng || null,
      }))
      .filter(r => r.lat && r.lng);

    console.log(`Matched ${averages.length} roads with coordinates`);

    await Average.insertMany(averages);
    console.log(` ${averages.length} averages inserted into MongoDB`);

  } catch (err) {
    console.error(' computeAverages failed:', err.message);
    throw err;
  }
}

module.exports = { computeAverages };