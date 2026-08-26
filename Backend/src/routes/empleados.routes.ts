import { Router } from 'express';
import { createEmpleado, getEmpleados } from '../controllers/empleadoController';

const router = Router();

router.post('/', createEmpleado);
router.get('/', getEmpleados);

export default router;
