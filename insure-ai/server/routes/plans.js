const express = require('express');
const router = express.Router();
const db = require('../db');

// GET Customer Profile
router.get('/profile/:id', async (req, res) => {
    try {
        const result = await db.execute(
            'SELECT * FROM CustomerProfile WHERE customer_id = :1',
            [req.params.id]
        );
        res.json({ profile: result.rows[0] || null });
    } catch (error) {
        console.error('Error fetching profile:', error);
        res.status(500).json({ error: 'Server error fetching profile' });
    }
});

// POST or PUT Customer Profile
router.post('/profile/:id', async (req, res) => {
    const customerId = req.params.id;
    const { dob, blood_group, medical_history, address } = req.body;
    
    try {
        const check = await db.execute(
            'SELECT id FROM CustomerProfile WHERE customer_id = :1',
            [customerId]
        );

        if (check.rows.length > 0) {
            // Update
            await db.execute(
                `UPDATE CustomerProfile 
                 SET dob = TO_DATE(:1, 'YYYY-MM-DD'), blood_group = :2, medical_history = :3, address = :4
                 WHERE customer_id = :5`,
                [dob, blood_group, medical_history, address, customerId],
                { autoCommit: true }
            );
        } else {
            // Insert
            await db.execute(
                `INSERT INTO CustomerProfile (customer_id, dob, blood_group, medical_history, address)
                 VALUES (:1, TO_DATE(:2, 'YYYY-MM-DD'), :3, :4, :5)`,
                [customerId, dob, blood_group, medical_history, address],
                { autoCommit: true }
            );
        }
        res.json({ message: 'Profile updated successfully' });
    } catch (error) {
        console.error('Error updating profile:', error);
        res.status(500).json({ error: error.message || 'Server error updating profile' });
    }
});

// GET Customer Plans
router.get('/:id', async (req, res) => {
    try {
        const result = await db.execute(
            'SELECT * FROM PlanInformation WHERE customer_id = :1',
            [req.params.id]
        );
        res.json({ plans: result.rows });
    } catch (error) {
        console.error('Error fetching plans:', error);
        res.status(500).json({ error: 'Server error fetching plans' });
    }
});

// ADD a Plan (mostly for Admin or initial seed)
router.post('/add', async (req, res) => {
    const { customer_id, plan_name, policy_number, coverage_amount } = req.body;
    try {
        await db.execute(
            `INSERT INTO PlanInformation (customer_id, plan_name, policy_number, coverage_amount)
             VALUES (:1, :2, :3, :4)`,
            [customer_id, plan_name, policy_number, coverage_amount],
            { autoCommit: true }
        );
        res.json({ message: 'Plan added successfully' });
    } catch (error) {
        console.error('Error adding plan:', error);
        res.status(500).json({ error: 'Server error adding plan' });
    }
});

module.exports = router;
