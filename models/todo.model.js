import { model, Schema } from "mongoose";
// import Joi from 'joi'

const todoSchema = new Schema({
    title: { type: String, required: true },
    when: { type: Date, required: true },
    completed: { type: Boolean, default: false },
    user: { type: String, required: true }
}, { timestamps: true });

// export const TodoSchemas = {
//     add: Joi.object({
//         title: Joi.string().required(),
//         when: Joi.date()
//             .min(new Date())
//             .required(),
//         user: Joi.string().lowercase().required(),
//     }),
// };

export default model('todos', todoSchema);