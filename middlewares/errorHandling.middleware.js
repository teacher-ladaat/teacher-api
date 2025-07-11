/**
 * 
 * @param {import("express").Request} req 
 * @param {import("express").Response} res 
 * @param {(error?) => void} next 
 */
export const notFound = (req, res, next) => {
    // כאשר שולחים פרמטר לנקסט
    // עוברים אוטומטית למידלוואר של השגיאות
    next({ message: 'url not found!', status: 404 });
}

/**
 * מטפל בכל סוגי השגיאות
 * @param {{ message?: string, status?: number }} err 
 * @param {import("express").Request} req 
 * @param {import("express").Response} res 
 * @param {(error?) => void} next 
 */
export const errorHandler = (err, req, res, next) => {
    const status = err.status ?? 500;
    const message = err.message ?? 'Server Error';
    res.status(status).json({ error: { message } });
};