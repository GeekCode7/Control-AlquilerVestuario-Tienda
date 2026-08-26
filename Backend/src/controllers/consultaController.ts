import { Request, Response } from 'express';
import pool from '../db';

export const getAlquilerPorNumero = async (req: Request, res: Response): Promise<void> => {
    try {
        const { numero } = req.params;
        const query = `
            SELECT 
                a.numero_alquiler, 
                a.fecha_programada_alquiler, 
                da.fecha_devolucion_real, 
                a.estado,
                c.nombre as cliente_nombre,
                e.nombre as empleado_nombre,
                json_agg(p.nombre_generico) as prendas
            FROM Alquileres a
            JOIN Personas c ON a.id_cliente = c.id_persona
            JOIN Personas e ON a.id_empleado = e.id_persona
            LEFT JOIN DetallesAlquiler da ON a.numero_alquiler = da.num_alquiler
            LEFT JOIN Prendas p ON da.ref_prenda = p.referencia
            WHERE a.numero_alquiler = $1
            GROUP BY a.numero_alquiler, c.nombre, e.nombre, da.fecha_devolucion_real
        `;
        const result = await pool.query(query, [numero]);

        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Alquiler no encontrado' });
            return;
        }
        res.json(result.rows[0]);
    } catch (error: any) {
        console.error('Error al obtener alquiler por número:', error);
        res.status(500).json({ error: 'Error interno al consultar alquiler' });
    }
};

export const getAlquileresPorCliente = async (req: Request, res: Response): Promise<void> => {
    try {
        const { idCliente } = req.params;

        // 1. Obtener datos del cliente
        const clienteQuery = `SELECT * FROM Personas WHERE id_persona = $1 AND tipo = 'CLIENTE'`;
        const clienteResult = await pool.query(clienteQuery, [idCliente]);

        if (clienteResult.rows.length === 0) {
            res.status(404).json({ error: 'Cliente no encontrado' });
            return;
        }

        const cliente = clienteResult.rows[0];

        // 2. Obtener alquileres vigentes
        const alquileresQuery = `
            SELECT 
                a.numero_alquiler, 
                a.fecha_programada_alquiler, 
                da.fecha_devolucion_real, 
                a.estado,
                json_agg(p.nombre_generico) as prendas
            FROM Alquileres a
            LEFT JOIN DetallesAlquiler da ON a.numero_alquiler = da.num_alquiler
            LEFT JOIN Prendas p ON da.ref_prenda = p.referencia
            WHERE a.id_cliente = $1 
            AND a.fecha_programada_alquiler >= CURRENT_DATE
            GROUP BY a.numero_alquiler, da.fecha_devolucion_real
            ORDER BY a.fecha_programada_alquiler ASC
        `;
        const alquileresResult = await pool.query(alquileresQuery, [idCliente]);

        res.json({
            cliente,
            alquileres: alquileresResult.rows
        });
    } catch (error: any) {
        console.error('Error al obtener alquileres por cliente:', error);
        res.status(500).json({ error: 'Error interno al consultar alquileres del cliente' });
    }
};

export const getAlquileresPorFecha = async (req: Request, res: Response): Promise<void> => {
    try {
        const { fecha } = req.params;
        const query = `
            SELECT 
                a.numero_alquiler, 
                a.fecha_programada_alquiler, 
                a.estado,
                c.nombre as cliente_nombre
            FROM Alquileres a
            JOIN Personas c ON a.id_cliente = c.id_persona
            WHERE a.fecha_programada_alquiler = $1
            ORDER BY a.numero_alquiler ASC
        `;
        const result = await pool.query(query, [fecha]);
        res.json(result.rows);
    } catch (error: any) {
        console.error('Error al obtener alquileres por fecha:', error);
        res.status(500).json({ error: 'Error interno al consultar alquileres por fecha' });
    }
};

export const getPrendasPorTalla = async (req: Request, res: Response): Promise<void> => {
    try {
        const { talla } = req.params;
        const query = `
            SELECT * 
            FROM Prendas 
            WHERE talla = $1 
            ORDER BY tipo, nombre_generico ASC
        `;
        const result = await pool.query(query, [talla]);
        res.json(result.rows);
    } catch (error: any) {
        console.error('Error al obtener prendas por talla:', error);
        res.status(500).json({ error: 'Error interno al consultar prendas por talla' });
    }
};
