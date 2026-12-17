import mongoose from 'mongoose';
import Product from '../models/product.model.js';

// מחזיר את אותו מבנה של dummyjson: { products, total, skip, limit }
// ?limit=12&skip=0 (limit=0 מחזיר הכול)
export const getAllProducts = async (req, res, next) => {
    try {
        const limit = Math.max(0, Number(req.query.limit ?? 30)) || 0;
        const skip = Math.max(0, Number(req.query.skip ?? 0)) || 0;

        const [products, total] = await Promise.all([
            Product.find().sort({ _id: 1 }).skip(skip).limit(limit),
            Product.countDocuments(),
        ]);

        res.json({ products, total, skip, limit: limit || total });
    } catch (error) {
        next({ message: error.message });
    }
};

export const getProductById = async (req, res, next) => {
    const { id } = req.params;
    try {
        if (!mongoose.isValidObjectId(id)) {
            return next({ status: 404, message: 'Product not found' });
        }
        const product = await Product.findById(id);
        if (!product) {
            return next({ status: 404, message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        next({ message: error.message });
    }
};

export const addProduct = async (req, res, next) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        next({ message: error.message });
    }
};

export const updateProduct = async (req, res, next) => {
    const { id } = req.params;
    try {
        if (!mongoose.isValidObjectId(id)) {
            return next({ status: 404, message: 'Product not found' });
        }
        const product = await Product.findByIdAndUpdate(id, {
            $set: req.body,
        }, { new: true, runValidators: true });

        if (!product) {
            return next({ status: 404, message: 'Product not found' });
        }
        res.status(200).json(product);
    } catch (error) {
        next({ message: error.message });
    }
};

export const deleteProduct = async (req, res, next) => {
    const { id } = req.params;
    try {
        if (!mongoose.isValidObjectId(id)) {
            return next({ status: 404, message: 'Product not found' });
        }
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return next({ status: 404, message: 'Product not found' });
        }
        res.status(204).end();
    } catch (error) {
        next({ message: error.message });
    }
};
