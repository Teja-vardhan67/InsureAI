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
const appointmentRoutes = require('./routes/appointments');
const plansRoutes = require('./routes/plans');

app.use('/api/auth', authRoutes);
app.use('/api/availability', availabilityRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/plans', plansRoutes);

// Admin Routes (Quick addition for Admin Dashboard)
app.get('/api/admin/users', async (req, res) => {
    try {
        const result = await db.execute('SELECT id, name, email, role, is_verified as status FROM Users');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

app.delete('/api/admin/users/:id', async (req, res) => {
    try {
        await db.execute('DELETE FROM Users WHERE id = :1', [req.params.id], { autoCommit: true });
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete user' });
    }
});

app.get('/api/admin/plans', async (req, res) => {
    try {
        const sql = `
            SELECT p.*, u.name as customer_name 
            FROM PlanInformation p 
            JOIN Users u ON p.customer_id = u.id
        `;
        const result = await db.execute(sql, [], { outFormat: 4002 });
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch plans' });
    }
});

// Basic Route
app.get('/', (req, res) => {
    res.send('InsureAI Oracle Backend is running!');
});

const portfinder = require('portfinder');
const fs = require('fs');

// Start Server
async function startServer() {
    try {
        await db.initialize();

        portfinder.basePort = PORT;
        const actualPort = await portfinder.getPortPromise();

        app.listen(actualPort, () => {
            console.log(`Server successfully bound and running on port ${actualPort}`);

            // Automatically update Vite proxy to point to this exact port
            const viteConfigPath = path.join(__dirname, '..', 'vite.config.ts');
            if (fs.existsSync(viteConfigPath)) {
                let viteConfig = fs.readFileSync(viteConfigPath, 'utf8');
                // Replace any localhost:500x with the actual dynamically found port
                viteConfig = viteConfig.replace(/target:\s*'http:\/\/localhost:\d+'/g, `target: 'http://localhost:${actualPort}'`);
                fs.writeFileSync(viteConfigPath, viteConfig);
                console.log(`-> Updated Frontend proxy to point to Port ${actualPort}`);
            }
        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
}

startServer();
