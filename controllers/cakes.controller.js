import Cake from '../models/cake.model.js';

export const getAllCakes = async (req, res, next) => {
    try {
        const cakes = await Cake.find();
        res.json(cakes);
    } catch (error) {
        next({ message: error.message });
    }
};

export const getCakeById = async (req, res, next) => {
    const { id } = req.params;
    try {
        const cake = await Cake.findById(id);
        if (!cake) {
            return next({ status: 404, message: 'Cake not found' });
        }
        res.json(cake);
    } catch (error) {
        next({ message: error.message });
    }
};

export const addCake = async (req, res, next) => {
    try {
        // TODO: validate with joi
        const cake = new Cake(req.body);
        await cake.save();
        res.status(201).json(cake);
    } catch (error) {
        next({ message: error.message });
    }
};

export const updateCake = async (req, res, next) => {
    try {
        const { id } = req.params;
        const cake = await Cake.findByIdAndUpdate(id, {
            $set: req.body,
        }, { new: true });

        res.status(200).json(cake);
    } catch (error) {
        next({ message: error.message });
    }
};

export const deleteCake = async (req, res, next) => {
    try {
        const { id } = req.params;

        await Cake.findByIdAndDelete(id);

        res.status(204).end();
    } catch (error) {
        next({ message: error.message });
    }
};