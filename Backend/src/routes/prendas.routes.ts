import { Router } from 'express';
import { createPrenda, getPrendas, getPrendasPorTalla, procesarLavanderia } from '../controllers/prendaController';

const router = Router();

router.post('/', createPrenda);
router.get('/', getPrendas);
router.get('/talla/:talla', getPrendasPorTalla);
router.put('/lavanderia', procesarLavanderia);

export default router;
