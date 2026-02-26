import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import pool from '../database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Configure storage for blog images
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'uploads/blog';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'blog-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Public: Get all posts
router.get('/', async (req, res) => {
    try {
        const [rows]: any = await pool.execute('SELECT * FROM posts ORDER BY created_at DESC');
        res.json(rows);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Public: Get a single post
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows]: any = await pool.execute('SELECT * FROM posts WHERE id = ?', [id] as any);
        if (rows.length === 0) return res.status(404).json({ error: 'Post not found' });
        res.json(rows[0]);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Create a post
router.post('/', authenticateToken, requireAdmin, upload.single('image'), async (req: any, res) => {
    const { title_fr, title_en, content_fr, content_en, author } = req.body;
    let { image_url } = req.body;

    if (!title_fr || !title_en || !content_fr || !content_en) {
        return res.status(400).json({ error: 'Titles and contents are required in both languages' });
    }

    // If file is uploaded, use its path
    if (req.file) {
        image_url = '/' + req.file.path.replace(/\\/g, '/');
    }

    try {
        const [result]: any = await pool.execute(
            'INSERT INTO posts (title_fr, title_en, content_fr, content_en, author, image_url) VALUES (?, ?, ?, ?, ?, ?)',
            [title_fr, title_en, content_fr, content_en, author, image_url] as any
        );
        res.status(201).json({ message: 'Post created successfully', id: result.insertId });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Update a post
router.put('/:id', authenticateToken, requireAdmin, upload.single('image'), async (req: any, res) => {
    const { id } = req.params;
    const { title_fr, title_en, content_fr, content_en, author } = req.body;
    let { image_url } = req.body;

    // If file is uploaded, use its path
    if (req.file) {
        image_url = '/' + req.file.path.replace(/\\/g, '/');
    }

    try {
        await pool.execute(
            'UPDATE posts SET title_fr = ?, title_en = ?, content_fr = ?, content_en = ?, author = ?, image_url = ? WHERE id = ?',
            [title_fr || '', title_en || '', content_fr || '', content_en || '', author || null, image_url || null, id] as any
        );
        res.json({ message: 'Post updated successfully' });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Delete a post
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    const { id } = req.params;
    try {
        await pool.execute('DELETE FROM posts WHERE id = ?', [id] as any);
        res.json({ message: 'Post deleted successfully' });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
