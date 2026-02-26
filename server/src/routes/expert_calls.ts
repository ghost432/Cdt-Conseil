import express from 'express';
import pool from '../database.js';
import nodemailer from 'nodemailer';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const {
            first_name,
            last_name,
            email,
            phone,
            call_date,
            call_time,
            is_client,
            call_object
        } = req.body;

        if (!first_name || !last_name || !email || !phone || !call_date || !call_time) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const [result] = await pool.execute(
            `INSERT INTO expert_calls (
                first_name, last_name, email, phone, call_date, call_time, is_client, call_object
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [first_name, last_name, email, phone, call_date, call_time, is_client, call_object]
        );

        // Send email notification
        try {
            const transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST || 'smtp.ionos.fr',
                port: 465,
                secure: true,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS
                },
                tls: { rejectUnauthorized: false }
            });

            const mailOptions = {
                from: `"Cdt-Conseil" <${process.env.SMTP_USER}>`,
                to: 'contact@nettmobfrance.fr',
                subject: `Nouvel Appel Expert Réservé - ${first_name} ${last_name}`,
                text: `
Une nouvelle réservation d'appel avec un expert a été soumise sur Cdt-Conseil.

PLANIFICATION :
- Date souhaitée : ${call_date}
- Heure souhaitée : ${call_time}

COORDONNÉES :
- Nom : ${first_name} ${last_name}
- Email : ${email}
- Téléphone : ${phone}
- Statut Client : ${is_client}

OBJET :
${call_object || 'N/A'}
                `
            };

            transporter.sendMail(mailOptions).catch(err => console.error('Echec envois email appel expert:', err));
        } catch (mailError) {
            console.error('Erreur configuration Nodemailer Appel Expert:', mailError);
        }

        res.status(201).json({ success: true, message: 'Réservation envoyée avec succès' });
    } catch (error: any) {
        console.error('Error submitting expert call:', error);
        res.status(500).json({ error: error.message });
    }
});

// Admin-only route to get expert calls with pagination
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const offset = (page - 1) * limit;

        const [countRows]: any = await pool.execute('SELECT COUNT(*) as count FROM expert_calls');
        const total = countRows[0].count;

        const [rows]: any = await pool.execute(
            'SELECT * FROM expert_calls ORDER BY created_at DESC LIMIT ? OFFSET ?',
            [limit.toString(), offset.toString()]
        );

        res.json({
            data: rows,
            total,
            page,
            totalPages: Math.ceil(total / limit)
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
