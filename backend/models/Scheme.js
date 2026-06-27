const mongoose = require('mongoose');

const SchemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  maxIncome: { type: Number, required: true }, // Logic: Income must be less than this
  minLand: { type: Number, default: 0 },       // Logic: Land must be at least this
  benefit: { type: String, required: true }
});

module.exports = mongoose.model('Scheme', SchemeSchema);