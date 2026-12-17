import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        start: { type: Date, required: true },
        end: { type: Date, required: true },
        owner: { type: String, required: true, index: true },
    },
    {
        versionKey: false,
    }
);

export default mongoose.models.Event || mongoose.model('Event', eventSchema);
