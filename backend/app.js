require('dotenv').config();
const express = require('express');
const app = express();
const errorHandler = require('./src/middleware/errorHandler');
const cookieParser = require('cookie-parser'); 
const connectDB = require('./src/config/dbConnection');
const seedAdmin = require('./src/config/seedAdmin');

const mongoose = require('mongoose');
const cors = require('cors')
const corsOptions = require('./src/config/corsOptions')
const PORT = process.env.PORT || 8000


app.use(cors(corsOptions))
app.use(express.json())
app.use(cookieParser())
app.use('/users', require('./src/routes/userRoutes'));
app.use('/products', require('./src/routes/productRoutes'));
app.use('/admin/auth', require('./src/routes/adminAuthRoutes.js'));
app.use('/auth', require('./src/routes/customerAuthRoutes'));
app.use('/api/cart', require('./src/routes/cartRoutes'));
app.use('/api/orders', require('./src/routes/orderRoutes'));
app.use('/api/admin/orders', require('./src/routes/adminOrderRoutes'));

app.use(errorHandler)

connectDB().then(() => {
    console.log('Connected to MongoDB');
    seedAdmin();
});

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT} `);
});
