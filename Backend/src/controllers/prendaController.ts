import { Request, Response } from 'express';
import pool, { query } from '../db';
import { Prenda, VestidoDama, TrajeCaballero, Disfraz, TipoPrenda } from '../types';

export const createPrenda = async (req: Request, res: Response): Promise<void> => {
    const client = await pool.connect();

    try {
        const body = req.body;

        await client.query('BEGIN');

        // 1. Insertar en tabla padre Prendas
        const insertPrendaText = `
            INSERT INTO Prendas(referencia, nombre_generico, color, marca, talla, valor_alquiler, estado, tipo)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING referencia
        `;
        const insertPrendaParams = [
            body.referencia,
            body.nombreGenerico,
            body.color,
            body.marca,
            body.talla,
            body.valorAlquiler,
            body.estado || 'DISPONIBLE',
            body.tipo
        ];

        const prendaResult = await client.query(insertPrendaText, insertPrendaParams);
        const refPrenda = prendaResult.rows[0].referencia;

        // 2. Insertar en tabla hija correspondiente
        if (body.tipo === TipoPrenda.VESTIDO && body.detalle) {
            await client.query(
                'INSERT INTO VestidosDama (ref_prenda, tiene_pedreria, es_largo, cantidad_piezas) VALUES ($1, $2, $3, $4)',
                [refPrenda, body.detalle.tienePedreria || false, body.detalle.esLargo || false, body.detalle.cantidadPiezas || 1]
            );
        } else if (body.tipo === TipoPrenda.TRAJE && body.detalle) {
            await client.query(
                'INSERT INTO TrajesCaballero (ref_prenda, tipo, aderezo) VALUES ($1, $2, $3)',
                [refPrenda, body.detalle.tipo || '', body.detalle.aderezo || '']
            );
        } else if (body.tipo === TipoPrenda.DISFRAZ && body.detalle) {
            await client.query(
                'INSERT INTO Disfraces (ref_prenda, nombre_personaje) VALUES ($1, $2)',
                [refPrenda, body.detalle.nombrePersonaje || body.detalle.nombre_personaje || '']
            );
        }

        await client.query('COMMIT');

        res.status(201).json({
            mensaje: 'Prenda y subtipo creados exitosamente',
            referencia: refPrenda
        });

    } catch (error: any) {
        await client.query('ROLLBACK');
        console.error('Error en transacción de crear prenda:', error);
        res.status(500).json({ error: 'Fallo al crear la prenda, transacción revertida.', detalle: error.message });
    } finally {
        client.release();
    }
};

export const getPrendas = async (req: Request, res: Response) => {
    try {
        const resultado = await query('SELECT * FROM Prendas');
        res.json(resultado.rows);
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener prendas', detalle: error.message });
    }
};

export const getPrendasPorTalla = async (req: Request, res: Response) => {
    try {
        const { talla } = req.params;
        const resultado = await query('SELECT * FROM Prendas WHERE talla = $1', [talla]);
        res.json(resultado.rows);
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Error al filtrar prendas por talla', detalle: error.message });
    }
};

export const procesarLavanderia = async (req: Request, res: Response): Promise<void> => {
    try {
        const { referencias } = req.body;
        if (!referencias || !Array.isArray(referencias) || referencias.length === 0) {
            res.status(400).json({ error: 'Debe enviar un array de referencias.' });
            return;
        }

        const placeholders = referencias.map((_, index) => `$${index + 1}`).join(', ');
        const queryText = `UPDATE Prendas SET estado = 'EN_MANTENIMIENTO' WHERE referencia IN (${placeholders}) RETURNING referencia`;

        const result = await query(queryText, referencias);

        res.json({
            mensaje: 'Prendas enviadas a lavandería exitosamente',
            procesadas: result.rows.map(row => row.referencia)
        });
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Error al procesar envío a lavandería', detalle: error.message });
    }
};
