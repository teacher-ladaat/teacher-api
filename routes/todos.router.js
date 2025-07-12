import { Router } from "express";
import { getTodosByUser, addTodo, updateTodo } from "../controllers/todos.controller.js";

const router = Router();

// must send query params: ?user=XXX (all details of owner)
router.get('/', getTodosByUser);

// router.get('/:id', getTodoById);

router.post('/', addTodo);

router.put('/:id/completed', updateTodo);

// router.delete('/:id', deleteTodo);

export default router;