import { Request, Response } from 'express';
import pool from '../db';
import { TipoPersona } from '../types/personas';

export const createCliente = async (req: Request, res: Response): Promise<void> => {
    console.log('Body recibido:', req.body);
    const client = await pool.connect();
    try {
        const { idPersona, nombre, direccion, telefono, correoElectronico } = req.body;

        if (idPersona === undefined) {
            res.status(400).json({ error: 'El campo idPersona es requerido' });
            client.release();
            return;
        }

        await client.query('BEGIN');

        await client.query(
            `INSERT INTO Personas (id_persona, nombre, direccion, telefono, tipo) 
             VALUES ($1, $2, $3, $4, $5)`,
            [idPersona, nombre, direccion, telefono, TipoPersona.CLIENTE]
        );

        await client.query(
            `INSERT INTO Clientes (id_cliente, correo_electronico) 
             VALUES ($1, $2)`,
            [idPersona, correoElectronico]
        );

        await client.query('COMMIT');

        res.status(201).json({
            mensaje: 'Cliente creado exitosamente',
            id_cliente: idPersona
        });
    } catch (error: any) {
        await client.query('ROLLBACK');
        console.error('Error al crear cliente:', error);
        res.status(500).json({ error: 'Error interno del servidor al crear cliente' });
    } finally {
        client.release();
    }
};

export const getClientes = async (req: Request, res: Response): Promise<void> => {
    try {
        const result = await pool.query(
            `SELECT p.id_persona, p.nombre, p.direccion, p.telefono, p.tipo, c.correo_electronico
             FROM Personas p
             JOIN Clientes c ON p.id_persona = c.id_cliente`
        );
        res.json(result.rows);
    } catch (error: any) {
        console.error('Error al obtener clientes:', error);
        res.status(500).json({ error: 'Error interno del servidor al obtener clientes' });
    }
};
