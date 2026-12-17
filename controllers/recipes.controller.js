import mongoose from 'mongoose';
import Recipe from '../models/recipe.model.js';

// מחזיר את אותו מבנה של dummyjson: { recipes, total, skip, limit }
// ?limit=12&skip=0 (limit=0 מחזיר הכול)
export const getAllRecipes = async (req, res, next) => {
    try {
        const limit = Math.max(0, Number(req.query.limit ?? 30)) || 0;
        const skip = Math.max(0, Number(req.query.skip ?? 0)) || 0;

        const [recipes, total] = await Promise.all([
            Recipe.find().sort({ _id: 1 }).skip(skip).limit(limit),
            Recipe.countDocuments(),
        ]);

        res.json({ recipes, total, skip, limit: limit || total });
    } catch (error) {
        next({ message: error.message });
    }
};

export const getRecipeById = async (req, res, next) => {
    const { id } = req.params;
    try {
        if (!mongoose.isValidObjectId(id)) {
            return next({ status: 404, message: 'Recipe not found' });
        }
        const recipe = await Recipe.findById(id);
        if (!recipe) {
            return next({ status: 404, message: 'Recipe not found' });
        }
        res.json(recipe);
    } catch (error) {
        next({ message: error.message });
    }
};

export const addRecipe = async (req, res, next) => {
    try {
        const recipe = new Recipe(req.body);
        await recipe.save();
        res.status(201).json(recipe);
    } catch (error) {
        next({ message: error.message });
    }
};

export const updateRecipe = async (req, res, next) => {
    const { id } = req.params;
    try {
        if (!mongoose.isValidObjectId(id)) {
            return next({ status: 404, message: 'Recipe not found' });
        }
        const recipe = await Recipe.findByIdAndUpdate(id, {
            $set: req.body,
        }, { new: true, runValidators: true });

        if (!recipe) {
            return next({ status: 404, message: 'Recipe not found' });
        }
        res.status(200).json(recipe);
    } catch (error) {
        next({ message: error.message });
    }
};

export const deleteRecipe = async (req, res, next) => {
    const { id } = req.params;
    try {
        if (!mongoose.isValidObjectId(id)) {
            return next({ status: 404, message: 'Recipe not found' });
        }
        const recipe = await Recipe.findByIdAndDelete(id);
        if (!recipe) {
            return next({ status: 404, message: 'Recipe not found' });
        }
        res.status(204).end();
    } catch (error) {
        next({ message: error.message });
    }
};
