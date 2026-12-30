import bcrypt from 'bcryptjs';
import User from '../models/user.model.js';

export const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hash });
        res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
    } catch (error) {
        if (error.code === 11000) {
            return next({ status: 409, message: 'email already exists' });
        }
        next({ message: error.message });
    }
};

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().select('name email role createdAt').sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        next({ message: error.message });
    }
};
