import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
console.log("SERVER.TS START");
import authRoutes from './routes/auth.js';
import messagesRoutes from './routes/messages.js';
import userRoutes from './routes/users.js';
import verificationRoutes from './routes/verifications.js';
import subscriptionsBelgiqueRoutes from './routes/subscriptions_belgique.js';
import subscriptionsLondresRoutes from './routes/subscriptions_londres.js';
import expertCallRoutes from './routes/expert_calls.js';
import postsRoutes from './routes/posts.js';
import statsRoutes from './routes/stats.js';
import { initializeDatabase } from './database.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();
const PORT = process.env.PORT || 5004;
app.use(cors());
app.use(express.json());
// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/users', userRoutes);
app.use('/api/verifications', verificationRoutes);
app.use('/api/subscriptions-belgique', subscriptionsBelgiqueRoutes);
app.use('/api/subscriptions-londres', subscriptionsLondresRoutes);
app.use('/api/expert-calls', expertCallRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/stats', statsRoutes);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
// Basic API route
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Cdt-Conseil Backend is running' });
});
// Serve static files from the client in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../../client/dist')));
    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, '../../client/dist/index.html'));
    });
}
console.log("CALLING INITIALIZE DATABASE");
initializeDatabase().then(() => {
    console.log("INITIALIZE DATABASE RESOLVED, CALLING app.listen");
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT} `);
    });
}).catch(e => {
    console.error("INITIALIZE DATABASE THREW ERROR", e);
});
//# sourceMappingURL=server.js.map