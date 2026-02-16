const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose.connect('mongodb://localhost:27017/ruralcare', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error(err));

const seedUsers = async () => {
    try {
        // Check if doctor exists
        const doctorExists = await User.findOne({ phone: '9999999999' });
        if (!doctorExists) {
            const doctor = new User({
                phone: '9999999999',
                role: 'doctor',
                profile: {
                    name: 'Dr. A.K. Sharma',
                    language: 'en',
                    location: { village: 'District Hospital' }
                }
            });
            await doctor.save();
            console.log('👨‍⚕️ Doctor Created: Dr. A.K. Sharma (Phone: 9999999999)');
        } else {
            console.log('👨‍⚕️ Doctor already exists.');
        }

        // Check if Doctor 2 exists
        const doctor2Exists = await User.findOne({ phone: '6666666666' });
        if (!doctor2Exists) {
            const doctor2 = new User({
                phone: '6666666666',
                role: 'doctor',
                profile: {
                    name: 'Dr. Priya Singh',
                    language: 'en',
                    location: { village: 'Community Health Center' }
                }
            });
            await doctor2.save();
            console.log('👨‍⚕️ Doctor 2 Created: Dr. Priya Singh (Phone: 6666666666)');
        }

        // Check if ASHA exists
        const ashaExists = await User.findOne({ phone: '8888888888' });
        if (!ashaExists) {
            const asha = new User({
                phone: '8888888888',
                role: 'asha',
                profile: {
                    name: 'Sunita Devi',
                    language: 'hi',
                    location: { village: 'Nabha' }
                }
            });
            await asha.save();
            console.log('👩‍⚕️ ASHA Worker Created: Sunita Devi (Phone: 8888888888)');
        } else {
            console.log('👩‍⚕️ ASHA already exists.');
        }

        // Check if Pharmacy exists
        const pharmacyExists = await User.findOne({ phone: '7777777777' });
        if (!pharmacyExists) {
            const pharmacy = new User({
                phone: '7777777777',
                role: 'pharmacy',
                profile: {
                    name: 'Sanjivani Chemist',
                    language: 'hi',
                    location: { village: 'Nabha Market' }
                }
            });
            await pharmacy.save();
            console.log('💊 Pharmacy Created: Sanjivani Chemist (Phone: 7777777777)');
        } else {
            console.log('💊 Pharmacy already exists.');
        }

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedUsers();
