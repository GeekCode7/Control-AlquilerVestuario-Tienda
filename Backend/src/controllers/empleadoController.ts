import { Request, Response } from 'express';
import pool from '../db';
import { TipoPersona } from '../types/personas';

export const createEmpleado = async (req: Request, res: Response): Promise<void> => {
    console.log('Body recibido:', req.body);
    const client = await pool.connect();
    try {
        const { idPersona, nombre, direccion, telefono, cargo } = req.body;

        if (idPersona === undefined) {
            res.status(400).json({ error: 'El campo idPersona es requerido' });
            client.release();
            return;
        }

        await client.query('BEGIN');

        await client.query(
            `INSERT INTO Personas (id_persona, nombre, direccion, telefono, tipo) 
             VALUES ($1, $2, $3, $4, $5)`,
            [idPersona, nombre, direccion, telefono, TipoPersona.EMPLEADO]
        );

        await client.query(
            `INSERT INTO Empleados (id_empleado, cargo) 
             VALUES ($1, $2)`,
            [idPersona, cargo]
        );

        await client.query('COMMIT');

        res.status(201).json({
            mensaje: 'Empleado creado exitosamente',
            id_empleado: idPersona
        });
    } catch (error: any) {
        await client.query('ROLLBACK');
        console.error('Error al crear empleado:', error);
        res.status(500).json({ error: 'Error interno del servidor al crear empleado' });
    } finally {
        client.release();
    }
};

export const getEmpleados = async (req: Request, res: Response): Promise<void> => {
    try {
        const result = await pool.query(
            `SELECT p.id_persona, p.nombre, p.direccion, p.telefono, p.tipo, e.cargo
             FROM Personas p
             JOIN Empleados e ON p.id_persona = e.id_empleado`
        );
        res.json(result.rows);
    } catch (error: any) {
        console.error('Error al obtener empleados:', error);
        res.status(500).json({ error: 'Error interno del servidor al obtener empleados' });
    }
};
