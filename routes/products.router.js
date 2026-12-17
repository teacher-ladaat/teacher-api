import { Router } from "express";
import { joiValidator } from "../middlewares/joi-validator.middleware.js";
import { productValidationSchema, productUpdateValidationSchema } from "../models/product.model.js";
import { getAllProducts, getProductById, addProduct, updateProduct, deleteProduct } from "../controllers/products.controller.js";

const router = Router();

router.get('/', getAllProducts);

router.get('/:id', getProductById);

router.post('/', joiValidator(productValidationSchema), addProduct);

router.put('/:id', joiValidator(productUpdateValidationSchema), updateProduct);

router.delete('/:id', deleteProduct);

export default router;
