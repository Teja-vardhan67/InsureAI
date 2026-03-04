const express = require('express');
const router = express.Router();
const db = require('../db');

// Save or Update Availability for an Agent
router.post('/', async (req, res) => {
    // Expecting: { agentId: number, schedule: [{ day: string, startTime: string, endTime: string, isAvailable: boolean }] }
    // For simplicity, we will just delete existing and insert new if they are available.
    const { agentId, schedule } = req.body;

    if (!agentId || !schedule) {
        return res.status(400).json({ message: 'Missing agentId or schedule data' });
    }

    try {
        // First, delete existing availability for this agent to do a fresh insert
        const delSql = `DELETE FROM Availability WHERE agent_id = :agentId`;
        await db.execute(delSql, { agentId });

        // Insert new available slots
        const insertSql = `
            INSERT INTO Availability (agent_id, day_of_week, start_time, end_time)
            VALUES (:agentId, :day, :startTime, :endTime)
        `;

        for (const slot of schedule) {
            if (slot.isAvailable) {
                await db.execute(insertSql, {
                    agentId,
                    day: slot.day,
                    startTime: slot.startTime,
                    endTime: slot.endTime
                });
            }
        }

        res.json({ message: 'Availability schedule saved successfully' });
    } catch (err) {
        console.error('Error saving availability:', err);
        res.status(500).json({ message: 'Server error saving availability' });
    }
});

// Get Availability for an Agent
router.get('/:agentId', async (req, res) => {
    const { agentId } = req.params;

    try {
        const sql = `
            SELECT day_of_week, start_time, end_time 
            FROM Availability 
            WHERE agent_id = :agentId
        `;
        const result = await db.execute(sql, { agentId }, { outFormat: 4002 }); // 4002 = OUT_FORMAT_OBJECT

        // Map database columns to a friendly JSON structure
        const availability = result.rows.map(row => ({
            day: row.DAY_OF_WEEK,
            startTime: row.START_TIME,
            endTime: row.END_TIME,
            isAvailable: true
        }));

        res.json({ availability });
    } catch (err) {
        console.error('Error fetching availability:', err);
        res.status(500).json({ message: 'Server error fetching availability' });
    }
});

module.exports = router;
