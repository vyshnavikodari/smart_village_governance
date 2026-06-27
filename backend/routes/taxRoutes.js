const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET all tax records for Admin Dashboard
router.get('/all-taxes', async (req, res) => {
    try {
        const residents = await User.find({ role: 'resident' }, 'name taxDetails property');
        res.json(residents);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST update tax status (When a citizen pays)
router.post('/pay-tax', async (req, res) => {
    const { userId, amountPaid } = req.body;
    try {
        const user = await User.findById(userId);
        user.taxDetails.totalPaid += amountPaid;
        user.taxDetails.pendingAmount -= amountPaid;
        user.taxDetails.status = user.taxDetails.pendingAmount <= 0 ? 'Paid' : 'Partial';
        user.taxDetails.lastPaymentDate = Date.now();
        
        await user.save();
        res.json({ message: "Payment Successful", user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;