import { Router } from "express";
import { getQuizzesByUser, addQuiz } from "../controllers/quizzes.controller.js";
import { joiValidator } from "../middlewares/joi-validator.middleware.js";
import { quizValidationSchema } from "../models/quiz.model.js";

const router = Router();

// must send query params: ?user=XXX (all details of owner)
router.get('/', getQuizzesByUser);

// router.get('/:id', getQuizById);

router.post('/', joiValidator(quizValidationSchema), addQuiz);

// router.put('/:id/completed', updateQuiz);

// router.delete('/:id', deleteQuiz);

export default router;