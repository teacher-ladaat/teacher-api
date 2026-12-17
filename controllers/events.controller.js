import mongoose from 'mongoose';
import Event from '../models/event.model.js';

const DEFAULT_ID = 'default';

function getDefaultEvent() {
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());
    return {
        _id: DEFAULT_ID,
        title: 'הכנת ש"ב בריאקט',
        start: `${today}T09:00:00.000Z`,
        end: `${today}T10:00:00.000Z`,
    };
}

const toClient = (doc) => {
    const { owner, ...event } = doc.toObject();
    return { ...event, owner };
};

const pickFields = (body = {}) =>
    Object.fromEntries(
        ['title', 'start', 'end'].filter((field) => body[field] !== undefined).map((field) => [field, body[field]])
    );

const notFound = (res) => res.status(404).json({ message: 'Event not found' });

const fail = (res, error) => {
    const status = ['ValidationError', 'CastError'].includes(error.name) ? 400 : 500;
    res.status(status).json({ message: error.message });
};

export const getAll = async (req, res) => {
    try {
        const events = await Event.find({ owner: req.owner });
        res.json([getDefaultEvent(), ...events.map(toClient)]);
    } catch (error) {
        fail(res, error);
    }
};

export const getById = async (req, res) => {
    const { id } = req.params;
    if (id === DEFAULT_ID) return res.json(getDefaultEvent());
    if (!mongoose.isValidObjectId(id)) return notFound(res);
    try {
        const event = await Event.findOne({ _id: id, owner: req.owner });
        if (!event) return notFound(res);
        res.json(toClient(event));
    } catch (error) {
        fail(res, error);
    }
};

export const create = async (req, res) => {
    try {
        const event = await Event.create({ ...pickFields(req.body), owner: req.owner });
        res.status(201).json(toClient(event));
    } catch (error) {
        fail(res, error);
    }
};

export const update = async (req, res) => {
    const { id } = req.params;
    if (id === DEFAULT_ID) return res.status(403).json({ message: 'The default event cannot be updated' });
    if (!mongoose.isValidObjectId(id)) return notFound(res);
    try {
        const event = await Event.findOneAndUpdate(
            { _id: id, owner: req.owner },
            pickFields(req.body),
            { new: true, runValidators: true }
        );
        if (!event) return notFound(res);
        res.json(toClient(event));
    } catch (error) {
        fail(res, error);
    }
};

export const remove = async (req, res) => {
    const { id } = req.params;
    if (id === DEFAULT_ID) return res.status(403).json({ message: 'The default event cannot be deleted' });
    if (!mongoose.isValidObjectId(id)) return notFound(res);
    try {
        const event = await Event.findOneAndDelete({ _id: id, owner: req.owner });
        if (!event) return notFound(res);
        res.sendStatus(204);
    } catch (error) {
        fail(res, error);
    }
};
