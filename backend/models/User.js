const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },

  role: {
    type: String,
    enum: ['resident', 'admin', 'sarpanch'],
    default: 'resident'
  },

  income: { type: Number, default: 0 },

  vehicles: [{
    vehicleType: String,
    regNumber: String
  }],

  familyMembers: [{
    name: String,
    relation: String,
    age: Number
  }],

  taxDetails: {
    pendingAmount: { type: Number, default: 0 },
    status: { type: String, default: 'Pending' }
  },

  property: {
    areaSqFt: { type: Number, default: 0 },
    surveyNumber: { type: String, default: "N/A" }
  }

}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);