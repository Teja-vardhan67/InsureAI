const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

// Import database connection
const db = require('./db');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const availabilityRoutes = require('./routes/availability');

app.use('/api/auth', authRoutes);
app.use('/api/availability', availabilityRoutes);

// Basic Route
app.get('/', (req, res) => {
    res.send('InsureAI Oracle Backend is running!');
});

// Start Server
async function startServer() {
    try {
        await db.initialize();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
}

startServer();
