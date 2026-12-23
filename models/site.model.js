import { model, Schema } from "mongoose";

// המזהה הוא מחרוזת קריאה (למשל banias), כדי שהכתובת בדפדפן תהיה ברורה
const siteSchema = new Schema({
    _id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    area: { type: String, enum: ['צפון', 'מרכז', 'דרום'], required: true },
    description: { type: String, required: true },
    image: { type: String },
});

export default model('sites', siteSchema);