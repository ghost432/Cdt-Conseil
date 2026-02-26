import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'cdt_conseil',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export const initializeDatabase = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('Connected to the MySQL database.');

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                role ENUM('user', 'admin') DEFAULT 'user'
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS messages (
                id INT AUTO_INCREMENT PRIMARY KEY,
                first_name VARCHAR(255) NOT NULL,
                last_name VARCHAR(255) NOT NULL,
                phone VARCHAR(50) NOT NULL,
                email VARCHAR(255) NOT NULL,
                subject VARCHAR(255) NOT NULL,
                content TEXT NOT NULL,
                is_read BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS verifications (
                id INT AUTO_INCREMENT PRIMARY KEY,
                first_name VARCHAR(255) NOT NULL,
                last_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL,
                phone VARCHAR(50) NOT NULL,
                legal_form VARCHAR(255),
                company_name VARCHAR(255),
                siret VARCHAR(100),
                kbis_path VARCHAR(255),
                statuts_path VARCHAR(255),
                id_proof_path VARCHAR(255),
                no_legal_proc VARCHAR(10),
                collective_proc VARCHAR(10),
                radical_target VARCHAR(255),
                planned_date VARCHAR(50),
                confidentiality_agreed BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS expert_calls (
                id INT AUTO_INCREMENT PRIMARY KEY,
                first_name VARCHAR(255) NOT NULL,
                last_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL,
                phone VARCHAR(50) NOT NULL,
                call_date VARCHAR(50) NOT NULL,
                call_time VARCHAR(20) NOT NULL,
                is_client VARCHAR(10),
                call_object TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS page_views (
                id INT AUTO_INCREMENT PRIMARY KEY,
                page_path VARCHAR(255) NOT NULL,
                view_count INT DEFAULT 1,
                last_viewed TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                UNIQUE(page_path)
            )
        `);

        // Create default admin user if none exists
        const [adminRows]: any = await connection.execute('SELECT * FROM users WHERE role = ?', ['admin']);
        if (adminRows.length === 0) {
            const defaultAdminEmail = 'admin@cdt-conseil.eu';
            const defaultAdminPassword = 'admin'; // VERY INSECURE: Change this for production!
            const hashedPassword = await bcrypt.hash(defaultAdminPassword, 10);

            await connection.execute(
                'INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)',
                [defaultAdminEmail, hashedPassword, 'admin']
            );
            console.log(`Default admin created: ${defaultAdminEmail} / ${defaultAdminPassword}`);
        }

        connection.release();
    } catch (error) {
        console.error('Error initializing MySQL database:', error);
    }
};

export default pool;
