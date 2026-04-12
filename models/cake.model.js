import { model, Schema } from "mongoose";

const cakeSchema = new Schema({
    name: { type: String, required: true },
    flavor: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    servings: { type: Number, required: true, min: 1 },
    image: { type: String },
});

export default model('cakes', cakeSchema);