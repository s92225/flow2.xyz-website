'use strict';

const { DatabaseSync } = require('node:sqlite');
const D = require('../site/assets/dining-knowledge.js');

function createDiningIndex({ restaurants, metadata }) {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    CREATE TABLE area (name TEXT, row_id INTEGER, PRIMARY KEY (name, row_id)) WITHOUT ROWID;
    CREATE TABLE tag (name TEXT, row_id INTEGER, PRIMARY KEY (name, row_id)) WITHOUT ROWID;
    BEGIN;
  `);
  const addArea = db.prepare('INSERT INTO area VALUES (?, ?)');
  const addTag = db.prepare('INSERT INTO tag VALUES (?, ?)');
  const regionsByDistrict = new Map();
  for (const { name, kind, districts } of metadata.lookupAreas ?? []) {
    if (kind !== 'region') continue;
    for (const district of districts) {
      if (!regionsByDistrict.has(district)) regionsByDistrict.set(district, []);
      regionsByDistrict.get(district).push(name);
    }
  }
  restaurants.forEach((record, i) => {
    for (const area of new Set([record.district, ...(record.localities ?? []), ...(regionsByDistrict.get(record.district) ?? [])])) {
      addArea.run(area, i);
    }
    for (const cuisine of new Set(record.cuisines)) addTag.run('cuisine:' + cuisine, i);
    if (!record.classificationReview && record.cuisineRaw?.includes('ramen')) addTag.run('dish:ramen', i);
  });
  db.exec('COMMIT');

  const area = db.prepare('SELECT row_id FROM area WHERE name = ? ORDER BY row_id');
  const tag = db.prepare('SELECT row_id FROM tag WHERE name = ? ORDER BY row_id');
  const areaTag = db.prepare('SELECT a.row_id FROM area a JOIN tag t ON t.row_id = a.row_id WHERE a.name = ? AND t.name = ? ORDER BY a.row_id');
  return (filters) => {
    const { district, cuisine, dish, budget, people, vegetarian, vegan, accessible, family } = filters;
    if (budget || people || vegetarian || vegan || accessible || family || (cuisine && dish) || (dish && dish !== 'ramen')) {
      return D.filter(restaurants, filters, metadata);
    }
    const wanted = dish ? 'dish:' + dish : cuisine ? 'cuisine:' + cuisine : '';
    const matches = district && wanted ? areaTag.all(district, wanted) : district ? area.all(district) : wanted ? tag.all(wanted) : null;
    return matches ? matches.map(({ row_id }) => restaurants[row_id]) : restaurants;
  };
}

module.exports = { createDiningIndex };
