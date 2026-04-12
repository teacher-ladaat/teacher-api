import { Router } from "express";
import { joiValidator } from "../middlewares/joi-validator.middleware.js";
import { cakeValidationSchema } from "../models/cake.model.js";
import { getAllCakes, getCakeById, addCake, updateCake, deleteCake } from "../controllers/cakes.controller.js";

const router = Router();

router.get('/', getAllCakes);

router.get('/:id', getCakeById);

router.post('/', joiValidator(cakeValidationSchema), addCake);

router.put('/:id', joiValidator(cakeValidationSchema), updateCake);

router.delete('/:id', deleteCake);

export default router;