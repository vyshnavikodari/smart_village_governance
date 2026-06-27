// VillageFund.js (Mongoose Model)
const mongoose = require('mongoose');

const villageFundSchema = new mongoose.Schema({
    totalAllocation: { type: Number, default: 200000 },
    remainingBalance: { type: Number, default: 135000 },
    spentBySector: {
        Water: { type: Number, default: 20000 },
        Electricity: { type: Number, default: 0 },
        Roads: { type: Number, default: 45000 },
        Others: { type: Number, default: 0 }
    }
});
module.exports = mongoose.model('VillageFund', villageFundSchema);