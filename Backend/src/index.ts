import express from 'express';
import cors from 'cors';
import { query } from './db';
import prendasRoutes from './routes/prendas.routes';
import clientesRoutes from './routes/clientes.routes';
import empleadosRoutes from './routes/empleados.routes';
import alquilerRoutes from './routes/alquiler.routes';
import consultasRoutes from './routes/consultas.routes';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Montaje de rutas
app.use('/api/prendas', prendasRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/empleados', empleadosRoutes);
app.use('/api/alquileres', alquilerRoutes);
app.use('/api/consultas', consultasRoutes);

// Ruta de prueba de conexión
app.get('/health', async (req, res) => {
    try {
        const resultado = await query('SELECT NOW()');
        res.json({
            estado: 'OK',
            mensaje: 'Servidor conectado a DB',
            hora_db: resultado.rows[0].now
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error de conexión a BD' });
    }
});

app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});
