import { Router } from 'express';
import {
    getAlquilerPorNumero,
    getAlquileresPorCliente,
    getAlquileresPorFecha,
    getPrendasPorTalla
} from '../controllers/consultaController';

const router = Router();

router.get('/alquiler/:numero', getAlquilerPorNumero);

router.get('/cliente/:idCliente', getAlquileresPorCliente);

router.get('/fecha/:fecha', getAlquileresPorFecha);

router.get('/prendas/talla/:talla', getPrendasPorTalla);

export default router;
