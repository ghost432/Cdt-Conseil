import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../database.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_cdt_conseil_2025';

router.post('/register', async (req, res) => {
    const { email, password, role = 'user' } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const [result]: any = await pool.execute(
            `INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)`,
            [email, hashedPassword, role]
        );

        res.status(201).json({ message: 'User created successfully', id: result.insertId });
    } catch (err: any) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: err.message });
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    try {
        const [rows]: any = await pool.execute(`SELECT * FROM users WHERE email = ?`, [email]);
        const user = rows[0];

        if (!user) return res.status(400).json({ error: 'Invalid credentials' });

        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) return res.status(400).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });

        res.json({
            token,
            user: { id: user.id, email: user.email, role: user.role }
        });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
