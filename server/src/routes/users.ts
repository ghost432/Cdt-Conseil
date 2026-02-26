import express from 'express';
import pool from '../database.js';
import bcrypt from 'bcrypt';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Route to get all users
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const [rows]: any = await pool.execute('SELECT id, email, role FROM users');
        res.json(rows);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Route to create a new user/admin
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    if (role !== 'user' && role !== 'admin') {
        return res.status(400).json({ error: 'Invalid role' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result]: any = await pool.execute(
            'INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)',
            [email, hashedPassword, role]
        );
        res.status(201).json({ success: true, message: 'User created successfully', id: result.insertId });
    } catch (err: any) {
        // Handle duplicate email error
        if (err.code === 'ER_DUP_ENTRY') {
             return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: err.message });
    }
});

export default router;
