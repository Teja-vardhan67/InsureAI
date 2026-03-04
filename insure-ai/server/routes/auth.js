const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const db = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key';

// Register User
router.post('/register', async (req, res) => {
    const { name, email, password, role, details } = req.body;

    try {
        // Check if user exists
        const checkSql = `SELECT email FROM Users WHERE email = :email`;
        const checkResult = await db.execute(checkSql, { email });

        if (checkResult.rows.length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Generate Verification Token
        const verificationToken = crypto.randomBytes(20).toString('hex');

        // Insert User
        const sql = `
            INSERT INTO Users (name, email, password_hash, role, details, verification_token, is_verified)
            VALUES (:name, :email, :passwordHash, :role, :details, :verificationToken, 0)
        `;

        await db.execute(sql, {
            name,
            email,
            passwordHash,
            role: role || 'Customer',
            details: details || '{}',
            verificationToken
        });

        // Simulate sending email
        console.log(`\n\n=== NEW USER REGISTERED ===`);
        console.log(`To verify ${email}, click this link:`);
        console.log(`http://localhost:5173/verify?token=${verificationToken}\n\n`);

        res.status(201).json({ message: 'User registered successfully. Please check your console/email for verification link.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during registration' });
    }
});

// Verify Email
router.post('/verify', async (req, res) => {
    const { token } = req.body;

    try {
        const sql = `SELECT id FROM Users WHERE verification_token = :token`;
        const result = await db.execute(sql, { token }, { outFormat: 4002 });

        if (result.rows.length === 0) {
            return res.status(400).json({ message: 'Invalid or expired verification token' });
        }

        const userId = result.rows[0].ID;

        // Update user
        const updateSql = `UPDATE Users SET is_verified = 1, verification_token = NULL WHERE id = :id`;
        await db.execute(updateSql, { id: userId });

        res.json({ message: 'Email verified successfully!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during verification' });
    }
});

// Login User
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const sql = `SELECT * FROM Users WHERE email = :email`;
        const result = await db.execute(sql, { email }, { outFormat: 4002 });

        if (result.rows.length === 0) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const user = result.rows[0];

        // Check if verified
        if (user.IS_VERIFIED === 0) {
            return res.status(401).json({ message: 'Please verify your email before logging in.' });
        }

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
        res.status(500).json({ message: 'Server error during login' });
    }
});

// Forgot Password
router.post('/forgot-password', async (req, res) => {
    const { email } = req.body;

    try {
        const sql = `SELECT * FROM Users WHERE email = :email`;
        const result = await db.execute(sql, { email }, { outFormat: 4002 });

        if (result.rows.length === 0) {
            // We return 200 even if user not found for security purposes
            return res.json({ message: 'If that email exists, a reset link has been sent.' });
        }

        const resetToken = crypto.randomBytes(20).toString('hex');
        const expiry = new Date(Date.now() + 3600000); // 1 hour

        const updateSql = `UPDATE Users SET reset_token = :resetToken, reset_token_expiry = :expiry WHERE email = :email`;
        await db.execute(updateSql, { resetToken, expiry, email });

        // Simulate sending email
        console.log(`\n\n=== PASSWORD RESET REQUESTED ===`);
        console.log(`To reset password for ${email}, click this link:`);
        console.log(`http://localhost:5173/reset-password?token=${resetToken}\n\n`);

        res.json({ message: 'If that email exists, a reset link has been sent.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during forgot password' });
    }
});

// Reset Password
router.post('/reset-password', async (req, res) => {
    const { token, newPassword } = req.body;

    try {
        const sql = `SELECT * FROM Users WHERE reset_token = :token AND reset_token_expiry > CURRENT_TIMESTAMP`;
        const result = await db.execute(sql, { token }, { outFormat: 4002 });

        if (result.rows.length === 0) {
            return res.status(400).json({ message: 'Invalid or expired password reset token' });
        }

        const user = result.rows[0];

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(newPassword, salt);

        const updateSql = `
            UPDATE Users 
            SET password_hash = :passwordHash, reset_token = NULL, reset_token_expiry = NULL 
            WHERE id = :id
        `;
        await db.execute(updateSql, { passwordHash, id: user.ID });

        res.json({ message: 'Password has been reset successfully. You can now log in.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during password reset' });
    }
});

module.exports = router;
