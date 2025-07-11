import Todo from '../models/todo.model.js';

export const getTodosByUser = async (req, res, next) => {
    try {
        const { user } = req.query;

        if (!user) {
            return next({ status: 400, message: 'you must send user query parameter' });
        }

        const todos = await Todo.find({ user });
        res.json(todos);
    } catch (error) {
        console.log(error);
        console.log(error.message);
        
        next({ message: error.message });
    }
};

// export const getTodoById = (req, res, next) => {
//     const { id } = req.params;
//     const Todo = Todo.find(p => p.id == id);
//     res.json(Todo);
// };

export const addTodo = async (req, res, next) => {
    try {
        // TODO: validate with joi
        const todo = new Todo(req.body);
        await todo.save();
        res.status(201).json(todo);
    } catch (error) {
        next({ message: error.message });
    }
};

// update
// export const updateTodo = async (req, res, next) => {
//     try {
//         const pId = req.params.id;
//         const { _id, name, price, amount } = req.body;

//         if (pId !== _id) {
//             // 409 - conflict - חוסר הגיון בנתונים שנשלחו
//             // return res.status(409).json({ message: 'id conflict' })
//             return next({ status: 409, message: 'id conflict' });
//         }

//         const Todo = await Todo.findByIdAndUpdate(pId, {
//             $set: { name, price, amount },
//         }, { new: true });

//         res.status(200).json(Todo);
//     } catch (error) {
//         next({ message: error.message });
//     }
// };

// delete
// export const deleteTodo = async (req, res, next) => {
//     try {
//         const { id } = req.params;

//         await Todo.findByIdAndDelete(id);

//         res.status(204).end();
//     } catch (error) {
//         next({ message: error.message });
//     }
// };