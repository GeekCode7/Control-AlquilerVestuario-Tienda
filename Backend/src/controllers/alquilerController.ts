import { Request, Response } from 'express';
import pool from '../db';
import { CrearAlquilerRequest } from '../types/alquiler';
import { EstadoPrenda } from '../types/index';
import { CobroNormalStrategy } from '../domain/strategies/CobroNormalStrategy';
import { CobroGalaStrategy } from '../domain/strategies/CobroGalaStrategy';
import { IEstrategiaCobro } from '../domain/strategies/IEstrategiaCobro';

export const crearAlquiler = async (req: Request, res: Response): Promise<void> => {
    console.log('Body recibido (Crear Alquiler):', req.body);
    const client = await pool.connect();

    try {
        const { idCliente, idEmpleado, fechaProgramada, prendas } = req.body as CrearAlquilerRequest;

        if (!idCliente || !idEmpleado || !fechaProgramada || !prendas || prendas.length === 0) {
            res.status(400).json({ error: 'Faltan datos obligatorios o la lista de prendas está vacía' });
            client.release();
            return;
        }

        await client.query('BEGIN');

        const placeholders = prendas.map((_, index) => `$${index + 1}`).join(', ');
        const checkQuery = `
            SELECT p.referencia, p.estado, p.valor_alquiler, tc.tipo AS tipo_traje_enum 
            FROM Prendas p
            LEFT JOIN TrajesCaballero tc ON p.referencia = tc.ref_prenda
            WHERE p.referencia IN (${placeholders})
        `;
        const checkResult = await client.query(checkQuery, prendas);

        const prendasNoDisponibles = checkResult.rows.filter(p => p.estado !== EstadoPrenda.DISPONIBLE);

        if (prendasNoDisponibles.length > 0) {
            await client.query('ROLLBACK');
            res.status(400).json({
                error: 'Algunas prendas no están disponibles',
                prendas_no_disponibles: prendasNoDisponibles.map(p => p.referencia)
            });
            client.release();
            return;
        }

        const insertAlquilerQuery = `
            INSERT INTO Alquileres (fecha_programada_alquiler, id_cliente, id_empleado, estado)
            VALUES ($1, $2, $3, 'ACTIVO')
            RETURNING numero_alquiler
        `;
        const alquilerResult = await client.query(insertAlquilerQuery, [fechaProgramada, idCliente, idEmpleado]);
        const numeroAlquiler = alquilerResult.rows[0].numero_alquiler;

        for (const ref of prendas) {
            await client.query(
                `INSERT INTO DetallesAlquiler (num_alquiler, ref_prenda) VALUES ($1, $2)`,
                [numeroAlquiler, ref]
            );
            await client.query(
                `UPDATE Prendas SET estado = $1 WHERE referencia = $2`,
                [EstadoPrenda.ALQUILADO, ref]
            );
        }

        let valorTotal = 0;
        const dias = req.body.dias || 1;

        for (const p of checkResult.rows) {
            let estrategia: IEstrategiaCobro;
            if (p.tipo_traje_enum === 'GALA') {
                estrategia = new CobroGalaStrategy();
            } else {
                estrategia = new CobroNormalStrategy();
            }
            valorTotal += estrategia.calcularTotal(Number(p.valor_alquiler), dias);
        }

        await client.query('COMMIT');

        res.status(201).json({
            mensaje: 'Alquiler creado exitosamente',
            numero_alquiler: numeroAlquiler,
            valor_total: valorTotal
        });

    } catch (error: any) {
        await client.query('ROLLBACK');
        console.error('Error al crear alquiler:', error);
        res.status(500).json({ error: 'Error interno del servidor al crear alquiler' });
    } finally {
        client.release();
    }
};

export const obtenerAlquileres = async (req: Request, res: Response): Promise<void> => {
    try {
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
            GROUP BY a.numero_alquiler, c.nombre, e.nombre, da.fecha_devolucion_real
            ORDER BY a.fecha_programada_alquiler DESC
        `;
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (error: any) {
        console.error('Error al obtener alquileres:', error);
        res.status(500).json({ error: 'Error interno del servidor al obtener alquileres' });
    }
};

export const registrarDevolucion = async (req: Request, res: Response): Promise<void> => {
    const { numero } = req.params;
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const checkAlquiler = await client.query(
            `SELECT estado FROM Alquileres WHERE numero_alquiler = $1`,
            [numero]
        );

        if (checkAlquiler.rows.length === 0) {
            await client.query('ROLLBACK');
            res.status(404).json({ error: 'Alquiler no encontrado' });
            client.release();
            return;
        }

        if (checkAlquiler.rows[0].estado === 'FINALIZADO') {
            await client.query('ROLLBACK');
            res.status(400).json({ error: 'El alquiler ya fue devuelto/finalizado' });
            client.release();
            return;
        }

        
        await client.query(
            `UPDATE Alquileres 
             SET estado = 'FINALIZADO' 
             WHERE numero_alquiler = $1`,
            [numero]
        );

    
        await client.query(
            `UPDATE DetallesAlquiler 
             SET fecha_devolucion_real = CURRENT_DATE 
             WHERE num_alquiler = $1`,
            [numero]
        );

        
        await client.query(
            `UPDATE Prendas 
             SET estado = $1 
             WHERE referencia IN (
                 SELECT ref_prenda FROM DetallesAlquiler WHERE num_alquiler = $2
             )`,
            [EstadoPrenda.DISPONIBLE, numero]
        );

        await client.query('COMMIT');

        res.status(200).json({ mensaje: 'Devolución registrada exitosamente' });

    } catch (error: any) {
        await client.query('ROLLBACK');
        console.error('Error al registrar devolución:', error);
        res.status(500).json({ error: 'Error interno del servidor al registrar la devolución' });
    } finally {
        client.release();
    }
};
