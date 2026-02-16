const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');

// GET /api/medicines - List all medicines
router.get('/', async (req, res) => {
    try {
        const medicines = await Medicine.find().sort({ name: 1 });
        res.json(medicines);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/medicines - Add new medicine
router.post('/', async (req, res) => {
    try {
        const { name, genericName, batchNumber, stock, expiryDate, price } = req.body;

        // Check if duplicate batch
        const existing = await Medicine.findOne({ batchNumber });
        if (existing) return res.status(400).json({ error: 'Batch already exists' });

        const newMedicine = new Medicine({
            name, genericName, batchNumber, stock, expiryDate, price
        });

        await newMedicine.save();
        res.status(201).json(newMedicine);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT /api/medicines/:id - Update stock/details
router.put('/:id', async (req, res) => {
    try {
        const updatedMedicine = await Medicine.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updatedMedicine);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/medicines/search - Find by name or generic (for AI substitution)
router.get('/search', async (req, res) => {
    try {
        const { query } = req.query;
        // Search by name OR genericName
        const medicines = await Medicine.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { genericName: { $regex: query, $options: 'i' } }
            ]
        });
        res.json(medicines);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
