const mongoose = require('mongoose');

const StaffSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, enum: ['Electrician', 'Plumber', 'Sanitation', 'Civil'], required: true },
  phone: { type: String, required: true },
  isAvailable: { type: Boolean, default: true }
});

module.exports = mongoose.model('Staff', StaffSchema);