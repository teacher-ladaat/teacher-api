import { model, Schema } from "mongoose";

const todoSchema = new Schema({
    title: { type: String, required: true },
    when: { type: Date, required: true },
    completed: { type: Boolean, default: false },
    user: { type: String, required: true }
});

export default model('todos', todoSchema);