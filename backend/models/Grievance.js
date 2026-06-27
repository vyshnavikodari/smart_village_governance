const mongoose = require('mongoose');

const grievanceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, enum: ['Water', 'Electricity', 'Roads', 'Others'], required: true },
    description: { type: String },
    status: { type: String, default: 'Pending' },
    priority: { type: String },
    assignedTo: { type: String },
    resolvedBy: { type: String },
    resolutionImage: { type: String },
    resolvedAt: { type: Date },
    cost: { type: Number, default: 0 } // NEW FIELD
}, { timestamps: true });

module.exports = mongoose.model('Grievance', grievanceSchema);