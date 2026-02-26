import express from 'express';
import pool from '../database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public: Track a page view
router.post('/track', async (req, res) => {
    const { path } = req.body;
    if (!path) return res.status(400).json({ error: 'Path is required' });

    try {
        await pool.execute(
            'INSERT INTO page_views (page_path, view_count) VALUES (?, 1) ON DUPLICATE KEY UPDATE view_count = view_count + 1',
            [path]
        );
        res.json({ message: 'View tracked' });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Get all page views
router.get('/page-views', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const [rows]: any = await pool.execute('SELECT * FROM page_views ORDER BY view_count DESC');
        res.json(rows);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Get dashboard summary counts
router.get('/dashboard-summary', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const [users]: any = await pool.execute('SELECT COUNT(*) as count FROM users');
        const [messages]: any = await pool.execute('SELECT COUNT(*) as count FROM messages');
        const [expert_calls]: any = await pool.execute('SELECT COUNT(*) as count FROM expert_calls');
        const [verifications]: any = await pool.execute('SELECT COUNT(*) as count FROM verifications');
        const [page_views]: any = await pool.execute('SELECT SUM(view_count) as total_views FROM page_views');

        const [subs_uk]: any = await pool.execute('SELECT COUNT(*) as count FROM subscriptions_londres');
        const [subs_be]: any = await pool.execute('SELECT COUNT(*) as count FROM subscriptions_belgique');

        res.json({
            users: users[0].count,
            messages: messages[0].count,
            expert_calls: expert_calls[0].count,
            verifications: verifications[0].count,
            subscriptions_uk: subs_uk[0].count,
            subscriptions_be: subs_be[0].count,
            total_views: page_views[0].total_views || 0
        });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
