import { Router } from "express";
import { joiValidator } from "../middlewares/joi-validator.middleware.js";
import { recipeValidationSchema, recipeUpdateValidationSchema } from "../models/recipe.model.js";
import { getAllRecipes, getRecipeById, addRecipe, updateRecipe, deleteRecipe } from "../controllers/recipes.controller.js";

const router = Router();

router.get('/', getAllRecipes);

router.get('/:id', getRecipeById);

router.post('/', joiValidator(recipeValidationSchema), addRecipe);

router.put('/:id', joiValidator(recipeUpdateValidationSchema), updateRecipe);

router.delete('/:id', deleteRecipe);

export default router;
