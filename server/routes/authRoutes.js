const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/auth/register - Register a new user (Patient/ASHA)
router.post('/register', async (req, res) => {
    try {
        const { phone, role, name, age, gender, village, language } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ phone });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists with this phone number' });
        }

        const newUser = new User({
            phone,
            role: role || 'patient',
            profile: {
                name,
                age,
                gender,
                village,
                language: language || 'en'
            }
        });

        const savedUser = await newUser.save();
        res.status(201).json({ message: 'User registered successfully', user: savedUser });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/auth/login - Mock Login with Phone
router.post('/login', async (req, res) => {
    try {
        const { phone } = req.body;

        const user = await User.findOne({ phone });
        if (!user) {
            return res.status(404).json({ error: 'User not found. Please register first.' });
        }

        // Mock Token Generation (In production, use JWT)
        const token = `mock-token-${user._id}-${Date.now()}`;

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.profile.name,
                role: user.role
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
