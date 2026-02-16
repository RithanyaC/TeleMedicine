const mongoose = require('mongoose');

const ConsultationSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null, // Can be null initially if waiting for assignment
    },
    ashaId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null,
    },
    symptoms: [{
        type: String,
    }],
    severity: {
        type: String,
        enum: ['low', 'medium', 'high', 'emergency'],
        default: 'low',
    },
    status: {
        type: String,
        enum: ['pending', 'ongoing', 'completed', 'cancelled'],
        default: 'pending',
    },
    notes: String,
    diagnosis: String,
    prescription: String,
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Consultation', ConsultationSchema);
