const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

const seedAdmin = async () => {
    try {
        // Check if an admin already exists
        const existingAdmin = await User.findOne({ role: 'Admin' });

        if (existingAdmin) {
            console.log('Admin user already exists.');
            return;
        }

        // Get credentials from environment variables or use defaults
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@modifix.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
        const adminFirstName = process.env.ADMIN_FIRSTNAME || 'Super';
        const adminLastName = process.env.ADMIN_LASTNAME || 'Admin';

        // Hash password
        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        // Create new admin user
        const newAdmin = await User.create({
            firstname: adminFirstName,
            lastname: adminLastName,
            email: adminEmail,
            password: hashedPassword,
            role: 'Admin',
            active: true
        });

        console.log(`Default Admin created: ${newAdmin.email}`);

    } catch (error) {
        console.error('Error seeding admin user:', error);
    }
};

module.exports = seedAdmin;
