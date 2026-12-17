import { model, Schema } from "mongoose";
import Joi from "joi";

const recipeSchema = new Schema({
    name: { type: String, required: true, trim: true },
    image: { type: String },
    cuisine: { type: String },
    rating: { type: Number },
    prepTimeMinutes: { type: Number },
    difficulty: { type: String, enum: ['קל', 'בינוני', 'קשה'] },
    ingredients: { type: [String], default: [] },
}, { timestamps: true });

// הוספה: שם חובה, השאר אופציונלי
export const recipeValidationSchema = Joi.object({
    name: Joi.string().trim().required(),
    image: Joi.string(),
    cuisine: Joi.string().trim(),
    rating: Joi.number().min(0).max(5),
    prepTimeMinutes: Joi.number().min(1),
    difficulty: Joi.string().valid('קל', 'בינוני', 'קשה'),
    ingredients: Joi.array().items(Joi.string().trim()),
});

// עדכון חלקי: כל השדות אופציונליים, אבל חייב להיות לפחות אחד
export const recipeUpdateValidationSchema = recipeValidationSchema
    .fork(['name'], (field) => field.optional())
    .min(1);

export default model('recipes', recipeSchema);
