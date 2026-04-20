import Quiz from '../models/quiz.model.js';

export const getQuizzesByUser = async (req, res, next) => {
    try {
        const { user } = req.query;

        if (!user) {
            return next({ status: 400, message: 'you must send user query parameter' });
        }

        const quizzes = await Quiz.find({ user });
        res.json(quizzes);
    } catch (error) {
        console.log(error);
        console.log(error.message);
        
        next({ message: error.message });
    }
};

// export const getQuizById = (req, res, next) => {
//     const { id } = req.params;
//     const Quiz = Quiz.find(p => p.id == id);
//     res.json(Quiz);
// };

export const addQuiz = async (req, res, next) => {
    try {
        const { user } = req.query;

        if (!user) {
            return next({ status: 400, message: 'you must send user query parameter' });
        }
        
        const quiz = new Quiz({ ...req.body, user });
        await quiz.save();
        res.status(201).json(quiz);
    } catch (error) {
        next({ message: error.message });
    }
};

// export const updateQuiz = async (req, res, next) => {
//     try {
//         const pId = req.params.id;
//         const quiz = await Quiz.findByIdAndUpdate(pId, {
//             $set: { completed: true },
//         }, { new: true });

//         res.status(200).json(quiz);
//     } catch (error) {
//         next({ message: error.message });
//     }
// };

// delete
// export const deleteQuiz = async (req, res, next) => {
//     try {
//         const { id } = req.params;

//         await Quiz.findByIdAndDelete(id);

//         res.status(204).end();
//     } catch (error) {
//         next({ message: error.message });
//     }
// };