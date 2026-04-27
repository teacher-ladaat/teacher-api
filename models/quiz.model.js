import { model, Schema } from "mongoose";
import Joi from 'joi';

const quizSchema = new Schema({
    question: String,
    answers: [String],
    correctAnswer: Number,
    user: String
}, { timestamps: true });

export const quizValidationSchema = Joi.object({
    question: Joi.string().trim().required(),
    answers: Joi.array().items(Joi.string().trim()).min(2).required(),
    correctAnswer: Joi.number().required().min(0).max(Joi.ref('answers', { adjust: (value) => value.length - 1 })),
});

export default model('quizzes', quizSchema);