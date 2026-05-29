const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const authRoutes =
    require('./routes/authRoutes');

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Database Connection
connectDB();


// Routes
app.use('/api/auth', authRoutes);
app.get('/api/users', async (req, res) => {

    // Simulate Delay
    await new Promise(resolve =>
        setTimeout(resolve, 3000)
    );

    res.json([

        {
            id: 1,
            name: 'John',
            role: 'General User'
        },

        {
            id: 2,
            name: 'Admin User',
            role: 'Admin'
        },

        {
            id: 3,
            name: 'David',
            role: 'General User'
        }

    ]);
});

// Server
app.listen(3000, () => {

    console.log(
        'Server running on port 3000'
    );

});