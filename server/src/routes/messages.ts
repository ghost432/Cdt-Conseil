import express from 'express';
import pool from '../database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import nodemailer from 'nodemailer';

const router = express.Router();

// Allow anyone to submit a message (contact form)
router.post('/', async (req, res) => {
    const { first_name, last_name, phone, email, subject, message } = req.body;

    if (!first_name || !last_name || !phone || !email || !subject || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const [result]: any = await pool.execute(
            `INSERT INTO messages (first_name, last_name, phone, email, subject, content) VALUES (?, ?, ?, ?, ?, ?)`,
            [first_name, last_name, phone, email, subject, message]
        );

        // Send email notification quietly in the background
        try {
            const transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST || 'smtp.ionos.fr',
                port: 465,
                secure: true,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS
                },
                tls: {
                    rejectUnauthorized: false
                }
            });

            const mailOptions = {
                from: `"Cdt-Conseil" <${process.env.SMTP_USER}>`,
                to: 'contact@nettmobfrance.fr',
                subject: `Nouveau Message de Contact - Cdt-Conseil: ${subject}`,
                text: `
Vous avez reçu un nouveau message depuis le formulaire de contact Cdt-Conseil.

Expéditeur : ${first_name} ${last_name}
Email : ${email}
Téléphone : ${phone}
Sujet : ${subject}

Message :
${message}

Connectez-vous à l'administration pour le gérer.
                `,
            };

            transporter.sendMail(mailOptions).catch(err => console.error('Echec envois email contact:', err));
        } catch (mailError) {
            console.error('Erreur configuration Nodemailer:', mailError);
        }

        res.status(201).json({ success: true, message: 'Message sent successfully', id: result.insertId });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Admin-only route to get messages stats
router.get('/stats', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const [totalRows]: any = await pool.execute('SELECT COUNT(*) as count FROM messages');
        const [unreadRows]: any = await pool.execute('SELECT COUNT(*) as count FROM messages WHERE is_read = FALSE');

        res.json({
            total: totalRows[0].count,
            unread: unreadRows[0].count
        });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Admin-only route to get paginated messages
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 20;
        const offset = (page - 1) * limit;

        const [countRows]: any = await pool.execute('SELECT COUNT(*) as count FROM messages');
        const total = countRows[0].count;

        // Ensure variables are strings for LIMIT and OFFSET bindings for better compatibility
        const [rows]: any = await pool.execute(
            `SELECT * FROM messages ORDER BY created_at DESC LIMIT ? OFFSET ?`,
            [limit.toString(), offset.toString()]
        );

        res.json({
            data: rows,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Admin-only route to mark message as read
router.put('/:id/read', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid message ID' });
        }
        await pool.execute('UPDATE messages SET is_read = TRUE WHERE id = ?', [id]);
        res.json({ success: true });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
