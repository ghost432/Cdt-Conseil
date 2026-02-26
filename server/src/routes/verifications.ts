import express from 'express';
import multer from 'multer';
import path from 'path';
import pool from '../database.js';
import fs from 'fs';
import nodemailer from 'nodemailer';

const router = express.Router();

// Configure storage for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'uploads/verifications';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

const cpUpload = upload.fields([
    { name: 'kbis', maxCount: 1 },
    { name: 'statuts', maxCount: 1 },
    { name: 'id_proof', maxCount: 1 }
]);

router.post('/', cpUpload, async (req: any, res) => {
    try {
        const {
            first_name,
            last_name,
            email,
            phone,
            legal_form,
            company_name,
            siret,
            no_legal_proc,
            collective_proc,
            radical_target,
            planned_date,
            confidentiality_agreed
        } = req.body;

        const files = req.files as { [fieldname: string]: Express.Multer.File[] };
        const kbis_file = files['kbis']?.[0];
        const statuts_file = files['statuts']?.[0];
        const id_proof_file = files['id_proof']?.[0];

        const kbis_path = kbis_file?.path || null;
        const statuts_path = statuts_file?.path || null;
        const id_proof_path = id_proof_file?.path || null;

        const [result] = await pool.execute(
            `INSERT INTO verifications (
                first_name, last_name, email, phone, legal_form, company_name, siret,
                kbis_path, statuts_path, id_proof_path, no_legal_proc, collective_proc,
                radical_target, planned_date, confidentiality_agreed
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                first_name, last_name, email, phone, legal_form, company_name, siret,
                kbis_path, statuts_path, id_proof_path, no_legal_proc, collective_proc,
                radical_target, planned_date, confidentiality_agreed === 'true' || confidentiality_agreed === true
            ]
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

            const attachments = [];
            if (kbis_file) attachments.push({ filename: kbis_file.originalname, path: kbis_file.path });
            if (statuts_file) attachments.push({ filename: statuts_file.originalname, path: statuts_file.path });
            if (id_proof_file) attachments.push({ filename: id_proof_file.originalname, path: id_proof_file.path });

            const mailOptions = {
                from: `"Cdt-Conseil" <${process.env.SMTP_USER}>`,
                to: 'contact@nettmobfrance.fr',
                subject: `Nouvelle Demande de Vérification - ${company_name || (first_name + ' ' + last_name)}`,
                text: `
Une nouvelle demande de vérification a été soumise sur Cdt-Conseil.

COORDONNÉES :
- Nom : ${first_name} ${last_name}
- Email : ${email}
- Téléphone : ${phone}

DÉTAILS SOCIÉTÉ :
- Raison Sociale : ${company_name || 'N/A'}
- Forme Juridique : ${legal_form || 'N/A'}
- SIRET : ${siret || 'N/A'}

SITUATION & OBJECTIFS :
- Pas de procédure judiciaire : ${no_legal_proc || 'N/A'}
- Pas de procédure collective : ${collective_proc || 'N/A'}
- Objectif : ${radical_target || 'N/A'}
- Date souhaitée : ${planned_date || 'N/A'}

Les documents justificatifs sont joints à cet email s'ils ont été fournis.
                `,
                attachments: attachments
            };

            transporter.sendMail(mailOptions).catch(err => console.error('Echec envois email verification:', err));
        } catch (mailError) {
            console.error('Erreur configuration Nodemailer Verification:', mailError);
        }

        res.status(201).json({ success: true, message: 'Demande de vérification envoyée avec succès' });
    } catch (error: any) {
        console.error('Error submitting verification:', error);
        res.status(500).json({ error: error.message });
    }
});

// Admin-only route to get verifications with pagination
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const offset = (page - 1) * limit;

        const [countRows]: any = await pool.execute('SELECT COUNT(*) as count FROM verifications');
        const total = countRows[0].count;

        const [rows]: any = await pool.execute(
            `SELECT * FROM verifications ORDER BY created_at DESC LIMIT ? OFFSET ?`,
            [limit, offset]
        );

        res.json({
            data: rows,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
