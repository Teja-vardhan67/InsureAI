const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key';

// Register User
router.post('/register', async (req, res) => {
    const { name, email, password, role, details } = req.body;

    try {
        // Check if user exists
        const checkSql = `SELECT email FROM Users WHERE email = :email`;
        // Pass binds as object matching named parameter :email
        const checkResult = await db.execute(checkSql, { email: email });

        if (checkResult.rows.length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Insert User
        const sql = `
      INSERT INTO Users (name, email, password_hash, role, details)
      VALUES (:name, :email, :passwordHash, :role, :details)
    `;

        // Pass binds as object matching named parameters
        await db.execute(sql, {
            name: name,
            email: email,
            passwordHash: passwordHash,
            role: role || 'Customer',
            details: details || '{}'
        });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Login User
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Find user by email
        const sql = `SELECT * FROM Users WHERE email = :email`;
        // Pass binds as object matching named parameter :email
        // Note: oracledb returns rows as arrays by default unless configured otherwise.
        // For simplicity, we'll access by index or configure outFormat in db.js (recommended).
        const result = await db.execute(sql, { email: email }, { outFormat: 4002 }); // 4002 = OUT_FORMAT_OBJECT

        if (result.rows.length === 0) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const user = result.rows[0];

        // Check password
        const isMatch = await bcrypt.compare(password, user.PASSWORD_HASH);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate JWT
        const payload = {
            user: {
                id: user.ID,
                role: user.ROLE
            }
        };

        jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
            if (err) throw err;
            res.json({ token, user: { id: user.ID, name: user.NAME, email: user.EMAIL, role: user.ROLE } });
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
