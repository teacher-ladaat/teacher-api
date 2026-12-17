import express from 'express';
import requireApiKey from '../middlewares/apiKey.js';
import * as events from '../controllers/events.controller.js';

const router = express.Router();

router.use(express.json());
router.use(requireApiKey);

router.get('/', events.getAll);
router.get('/:id', events.getById);
router.post('/', events.create);
router.put('/:id', events.update);
router.delete('/:id', events.remove);

export default router;
