const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    phone: {
        type: String,
        required: true,
        unique: true,
    },
    role: {
        type: String,
        enum: ['patient', 'doctor', 'asha', 'pharmacy'],
        default: 'patient',
    },
    profile: {
        name: String,
        age: Number,
        gender: {
            type: String,
            enum: ['Male', 'Female', 'Other'],
        },
        language: {
            type: String,
            enum: ['en', 'hi', 'pa'], // English, Hindi, Punjabi
            default: 'en',
        },
        location: {
            lat: Number,
            lng: Number,
            village: String,
        },
    },
    medicalHistory: [{
        type: String,
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('User', UserSchema);
