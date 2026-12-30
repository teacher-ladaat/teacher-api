import { model, Schema } from 'mongoose';
import Joi from 'joi';

const userSchema = new Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, default: 'user' },
}, { timestamps: true });

export const registerValidationSchema = Joi.object({
    name: Joi.string().trim().min(2).required(),
    email: Joi.string().trim().lowercase().email({ tlds: false }).required(),
    password: Joi.string().min(6).max(72).required(),
});

export default model('users', userSchema);
