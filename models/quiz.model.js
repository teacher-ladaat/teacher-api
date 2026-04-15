import { model, Schema } from "mongoose";
import Joi from 'joi';

const quizSchema = new Schema({
    question: String,
    answers: [String],
    correctAnswer: Number,
    user: String
});

export const quizValidationSchema = Joi.object({
    question: Joi.string().trim().required(),
    answers: Joi.array().items(Joi.string().trim()).min(2).required(),
    correctAnswer: Joi.number().required().min(0).max(Joi.ref('answers', { adjust: (value) => value.length - 1 })),
    user: Joi.string().trim().required()
});

export default model('quizzes', quizSchema);