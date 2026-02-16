const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/ruralcare', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => {
        console.log('✅ Connected');
        checkUsers();
    })
    .catch(err => console.error(err));

const checkUsers = async () => {
    try {
        const users = await User.find({}, 'phone role profile.name');
        console.table(users.map(u => ({ phone: u.phone, role: u.role, name: u.profile.name })));
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};
