const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    residentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    residentName: String,
    serviceType: { type: String, enum: ['Income Certificate', 'Birth Certificate', 'Residence Proof'] },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
    appliedDate: { type: Date, default: Date.now },
    remarks: String
});

module.exports = mongoose.model('ServiceRequest', requestSchema);