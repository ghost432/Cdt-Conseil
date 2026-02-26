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
            street,
            city,
            postal_code,
            country,
            company_type,
            additional_notes
        } = req.body;

        if (!first_name || !last_name || !email || !phone) {
            return res.status(400).json({ error: 'Primary contact fields are required' });
        }

        const [result] = await pool.execute(
            `INSERT INTO subscriptions_belgique (
                first_name, last_name, email, phone, street, city, postal_code, country, company_type, additional_notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [first_name, last_name, email, phone, street, city, postal_code, country, company_type, additional_notes]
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
                subject: `Nouvelle Souscription Belgique - ${first_name} ${last_name}`,
                text: `
Une nouvelle souscription pour une société en Belgique a été soumise sur Cdt-Conseil.

COORDONNÉES :
- Nom : ${first_name} ${last_name}
- Email : ${email}
- Téléphone : ${phone}

ADRESSE :
- Rue : ${street || 'N/A'}
- Ville : ${city || 'N/A'}
- Code Postal : ${postal_code || 'N/A'}
- Pays : ${country || 'N/A'}

PROJET :
- Type de société : ${company_type || 'N/A'}
- Notes additionnelles : ${additional_notes || 'N/A'}
                `
            };

            transporter.sendMail(mailOptions).catch(err => console.error('Echec envois email souscription belgique:', err));
        } catch (mailError) {
            console.error('Erreur configuration Nodemailer Souscription Belgique:', mailError);
        }

        res.status(201).json({ success: true, message: 'Souscription envoyée avec succès' });
    } catch (error: any) {
        console.error('Error submitting subscription:', error);
        res.status(500).json({ error: error.message });
    }
});

// Admin-only route to get subscriptions with pagination
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const offset = (page - 1) * limit;

        const [countRows]: any = await pool.execute('SELECT COUNT(*) as count FROM subscriptions_belgique');
        const total = countRows[0].count;

        const [rows]: any = await pool.execute(
            'SELECT * FROM subscriptions_belgique ORDER BY created_at DESC LIMIT ? OFFSET ?',
            [limit.toString(), offset.toString()] // Keep as string for prepared statements or strict mode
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
