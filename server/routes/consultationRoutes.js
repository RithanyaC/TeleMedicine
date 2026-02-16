const express = require('express');
const router = express.Router();
const Consultation = require('../models/Consultation');
const User = require('../models/User');

const { analyzeSymptoms } = require('../ai/engine');

// POST /api/consultations/request - Create a new consultation request
router.post('/request', async (req, res) => {
    try {
        let { patientId, symptoms, doctorId, ashaId } = req.body;

        // Basic validation
        if (!patientId) return res.status(400).json({ error: 'Patient ID is required' });

        // AI Logic: Analyze Symptoms
        const aiResult = analyzeSymptoms(symptoms || []);

        // Load Balancer: Auto-assign Doctor if not selected
        if (!doctorId) {
            // Find all doctors
            const doctors = await User.find({ role: 'doctor' });

            if (doctors.length > 0) {
                // Find doctor with least pending consultations
                let minPending = Infinity;
                let selectedDoc = doctors[0];

                for (const doc of doctors) {
                    const pendingCount = await Consultation.countDocuments({
                        doctorId: doc._id,
                        status: 'pending'
                    });

                    if (pendingCount < minPending) {
                        minPending = pendingCount;
                        selectedDoc = doc;
                    }
                }
                doctorId = selectedDoc._id;
            }
        }

        const newConsultation = new Consultation({
            patientId,
            symptoms,
            severity: aiResult.severity, // Auto-set by AI
            specialist: aiResult.specialist, // Extended field
            notes: `AI Condition: ${aiResult.condition}`, // Store AI diagnosis
            doctorId,
            ashaId,
            status: 'pending'
        });

        const savedConsultation = await newConsultation.save();
        res.status(201).json({ ...savedConsultation.toObject(), aiResult });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/consultations/queue - Get pending consultations for a doctor
router.get('/queue', async (req, res) => {
    try {
        const { doctorId } = req.query;

        // Build query: if doctorId provided, filter by it. Always status 'pending'.
        // In a real load balancer, we might query for unassigned (doctorId: null) too.
        const query = { status: 'pending' };
        if (doctorId) query.doctorId = doctorId;

        const queue = await Consultation.find(query)
            .populate('patientId', 'profile.name profile.age profile.gender') // Populate basic patient info
            .sort({ createdAt: 1 }); // FIFO (First In First Out)

        res.json(queue);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/consultations/history/:patientId - Get past consultations
router.get('/history/:patientId', async (req, res) => {
    try {
        const history = await Consultation.find({ patientId: req.params.patientId })
            .populate('doctorId', 'profile.name')
            .sort({ createdAt: -1 });
        res.json(history);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/consultations/stats/doctor/:doctorId - Get doctor stats
router.get('/stats/doctor/:doctorId', async (req, res) => {
    try {
        const { doctorId } = req.params;
        const pending = await Consultation.countDocuments({ doctorId, status: 'pending' });
        const completed = await Consultation.countDocuments({ doctorId, status: 'completed' });

        // Calculate average wait time (Mock logic for now as we don't track wait time strictly)
        const avgWait = Math.floor(Math.random() * 20) + 5;

        res.json({
            waiting: pending,
            completed: completed,
            avgWait: `${avgWait} min`,
            highPriority: await Consultation.countDocuments({ doctorId, status: 'pending', severity: 'high' })
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PATCH /api/consultations/:id/status - Update status (accept, complete, etc)
router.patch('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const consultation = await Consultation.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.json(consultation);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
