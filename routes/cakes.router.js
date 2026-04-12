import { Router } from "express";
import { getAllCakes, getCakeById, addCake, updateCake, deleteCake } from "../controllers/cakes.controller.js";

const router = Router();

router.get('/', getAllCakes);

router.get('/:id', getCakeById);

router.post('/', addCake);

router.put('/:id', updateCake);

router.delete('/:id', deleteCake);

export default router;