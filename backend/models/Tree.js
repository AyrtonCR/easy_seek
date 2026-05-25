const mongoose = require('mongoose');

const TreeSchema = new mongoose.Schema({
  name: { type: String, required: true },       // e.g., "Peach Tree", "Lemon Bush"
  address: { type: String, required: true },    // e.g., "Hagley Park Central"
  lat: { type: Number, required: true },        // e.g., -43.5320
  lng: { type: Number, required: true },        // e.g., 172.6362
  status: { type: String, required: true },     // "Ripe", "Unripe", "End of Season"
  type: { type: String, required: true },       // "Citrus", "Stone Fruit", "Berry"
  lastUpdated: { type: String, required: true }  // "dd/mm/yyyy"
});

module.exports = mongoose.model('Tree', TreeSchema);