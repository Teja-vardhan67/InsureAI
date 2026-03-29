const express = require('express');
const router = express.Router();
const db = require('../db');
const { sendNotificationEmail } = require('../utils/email');

// Get all Agents
router.get('/agents', async (req, res) => {
    try {
        const sql = `SELECT id, name, email FROM Users WHERE role = 'Agent'`;
        const result = await db.execute(sql, [], { outFormat: 4002 });

        const mappedAgents = result.rows.map(row => ({
            id: row.ID,
            name: row.NAME,
            email: row.EMAIL
        }));

        res.json({ agents: mappedAgents });
    } catch (err) {
        console.error('Error fetching agents:', err);
        res.status(500).json({ message: 'Server error fetching agents' });
    }
});

// Create a new Appointment
router.post('/', async (req, res) => {
    const { customerId, agentId, appointmentDate, reason } = req.body;

    if (!customerId || !agentId || !appointmentDate) {
        return res.status(400).json({ message: 'Missing required appointment fields' });
    }

    try {
        // Check for conflicts
        const checkSql = `
            SELECT id FROM Appointments 
            WHERE agent_id = :agentId 
            AND appointment_date = TO_TIMESTAMP(:appointmentDate, 'YYYY-MM-DD HH24:MI:SS')
            AND status != 'Cancelled'
        `;
        const conflictCheck = await db.execute(checkSql, { agentId, appointmentDate });

        if (conflictCheck.rows && conflictCheck.rows.length > 0) {
            return res.status(409).json({ message: 'This time slot has already been booked by another customer.' });
        }

        // Oracle timestamp format: YYYY-MM-DD HH24:MI:SS
        const sql = `
            INSERT INTO Appointments (customer_id, agent_id, appointment_date, status, reason)
            VALUES (:customerId, :agentId, TO_TIMESTAMP(:appointmentDate, 'YYYY-MM-DD HH24:MI:SS'), 'Pending', :reason)
        `;

        await db.execute(sql, {
            customerId,
            agentId,
            appointmentDate,
            reason: reason || ''
        });

        // Fetch emails to send notifications
        const emailsSql = `
            SELECT 
                (SELECT email FROM Users WHERE id = :customerId) as customer_email,
                (SELECT email FROM Users WHERE id = :agentId) as agent_email
            FROM dual
        `;
        const emailResult = await db.execute(emailsSql, { customerId, agentId });
        if (emailResult.rows && emailResult.rows.length > 0) {
            const customerEmail = emailResult.rows[0].CUSTOMER_EMAIL;
            const agentEmail = emailResult.rows[0].AGENT_EMAIL;
            
            sendNotificationEmail(
                customerEmail, 
                'Appointment Requested', 
                `<p>Your appointment has been requested for ${appointmentDate}. Status is <b>Pending</b>.</p>`
            );
            sendNotificationEmail(
                agentEmail, 
                'New Appointment Request', 
                `<p>You have a new appointment request for ${appointmentDate}.</p>`
            );
        }

        res.status(201).json({ message: 'Appointment requested successfully' });
    } catch (err) {
        console.error('Error creating appointment:', err);
        res.status(500).json({ message: 'Server error creating appointment' });
    }
});

// Get appointments for an Agent
router.get('/agent/:agentId', async (req, res) => {
    try {
        const sql = `
            SELECT a.id, a.appointment_date, a.status, a.reason, u.name as customer_name, u.email as customer_email
            FROM Appointments a
            JOIN Users u ON a.customer_id = u.id
            WHERE a.agent_id = :agentId
            ORDER BY a.appointment_date DESC
        `;
        const result = await db.execute(sql, { agentId: req.params.agentId }, { outFormat: 4002 });

        // Map output
        const appointments = result.rows.map(row => ({
            id: row.ID,
            date: row.APPOINTMENT_DATE,
            status: row.STATUS,
            reason: row.REASON,
            customerName: row.CUSTOMER_NAME,
            customerEmail: row.CUSTOMER_EMAIL
        }));

        res.json({ appointments });
    } catch (err) {
        console.error('Error fetching agent appointments:', err);
        res.status(500).json({ message: 'Server error fetching appointments' });
    }
});

// Get appointments for a Customer
router.get('/customer/:customerId', async (req, res) => {
    try {
        const sql = `
            SELECT a.id, a.appointment_date, a.status, a.reason, u.name as agent_name
            FROM Appointments a
            JOIN Users u ON a.agent_id = u.id
            WHERE a.customer_id = :customerId
            ORDER BY a.appointment_date DESC
        `;
        const result = await db.execute(sql, { customerId: req.params.customerId }, { outFormat: 4002 });

        const appointments = result.rows.map(row => ({
            id: row.ID,
            date: row.APPOINTMENT_DATE,
            status: row.STATUS,
            reason: row.REASON,
            agentName: row.AGENT_NAME
        }));

        res.json({ appointments });
    } catch (err) {
        console.error('Error fetching customer appointments:', err);
        res.status(500).json({ message: 'Server error fetching appointments' });
    }
});

// Update appointment status
router.put('/:id/status', async (req, res) => {
    const { status } = req.body;
    try {
        const sql = `UPDATE Appointments SET status = :status WHERE id = :id`;
        await db.execute(sql, { status, id: req.params.id });

        // Fetch customer email to notify
        const getEmailSql = `
            SELECT u.email, u.name 
            FROM Appointments a 
            JOIN Users u ON a.customer_id = u.id 
            WHERE a.id = :id
        `;
        const emailResult = await db.execute(getEmailSql, { id: req.params.id });
        if (emailResult.rows && emailResult.rows.length > 0) {
            const customerEmail = emailResult.rows[0].EMAIL;
            sendNotificationEmail(
                customerEmail,
                `Appointment Status Updated: ${status}`,
                `<p>Your appointment status has been updated to <b>${status}</b>.</p>`
            );
        }

        res.json({ message: 'Status updated successfully' });
    } catch (err) {
        console.error('Error updating status:', err);
        res.status(500).json({ message: 'Server error updating status' });
    }
});

module.exports = router;
