const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    genericName: {
        type: String, // For AI substitution suggestions
    },
    batchNumber: String,
    stock: {
        type: Number,
        required: true,
        default: 0,
    },
    expiryDate: Date,
    price: Number,
    pharmacyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Link to the specific pharmacy/ASHA managing this
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Medicine', MedicineSchema);
