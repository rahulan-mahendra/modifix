require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/userModel');

mongoose.set('strictQuery', false);

const verify = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log('Connected to DB');
        const admin = await User.findOne({ role: 'Admin' });
        if (admin) {
            console.log(`Admin Found: ${admin.email}`);
        } else {
            console.log('Admin NOT Found');
        }
    } catch (error) {
        console.error(error);
    } finally {
        await mongoose.disconnect();
        process.exit();
    }
};

verify();
