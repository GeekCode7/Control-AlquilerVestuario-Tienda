import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME,
});

pool.on('connect', () => {
    console.log('🔗 Nueva conexión establecida con PostgreSQL');
});

// Probar la conexión inicial
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error('❌ Error conectando a la Base de Datos:', err.message);
    } else {
        console.log('✅ Conexión inicial a PostgreSQL exitosa - Hora DB:', res.rows[0].now);
    }
});

export default pool;

export const query = (text: string, params?: any[]) => pool.query(text, params);
