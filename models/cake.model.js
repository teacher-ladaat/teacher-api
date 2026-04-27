import { model, Schema } from "mongoose";
import Joi from "joi";

const cakeSchema = new Schema({
    name: { type: String },
    flavor: { type: String },
    price: { type: Number },
    servings: { type: Number },
    image: { type: String },
}, { timestamps: true });

export const cakeValidationSchema = Joi.object({
    name: Joi.string().trim().required(),
    flavor: Joi.string().trim().required(),
    price: Joi.number().required().positive(),
    servings: Joi.number().required().min(1),
    image: Joi.string().uri(),
});

export default model('cakes', cakeSchema);