import { Router } from 'express';
import { crearAlquiler, obtenerAlquileres, registrarDevolucion } from '../controllers/alquilerController';

const router = Router();

router.post('/', crearAlquiler);
router.get('/', obtenerAlquileres);
router.put('/:numero/devolucion', registrarDevolucion);

export default router;
