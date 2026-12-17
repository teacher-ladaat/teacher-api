import { model, Schema } from "mongoose";
import Joi from "joi";

const productSchema = new Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String },
    category: { type: String },
    brand: { type: String },
    price: { type: Number },
    stock: { type: Number, default: 0 },
    rating: { type: Number },
    image: { type: String },
}, { timestamps: true });

// הוספה: שם המוצר חובה, השאר אופציונלי
export const productValidationSchema = Joi.object({
    title: Joi.string().trim().required(),
    description: Joi.string().allow(''),
    category: Joi.string().trim(),
    brand: Joi.string().trim(),
    price: Joi.number().positive(),
    stock: Joi.number().integer().min(0),
    rating: Joi.number().min(0).max(5),
    image: Joi.string(),
});

// עדכון חלקי: כל השדות אופציונליים, אבל חייב להיות לפחות אחד
export const productUpdateValidationSchema = productValidationSchema
    .fork(['title'], (field) => field.optional())
    .min(1);

export default model('products', productSchema);
