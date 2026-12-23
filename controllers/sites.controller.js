import Site from '../models/site.model.js';

// הרשימה מחזירה רק מזהה, שם ואזור; התיאור והתמונה מוחזרים רק עבור אתר בודד
export const getAllSites = async (req, res, next) => {
    try {
        const sites = await Site.find().select('name area').sort({ name: 1 });
        res.json(sites);
    } catch (error) {
        next({ message: error.message });
    }
};

export const getSiteById = async (req, res, next) => {
    const { id } = req.params;
    try {
        const site = await Site.findById(id);
        if (!site) {
            return next({ status: 404, message: 'Site not found' });
        }
        res.json(site);
    } catch (error) {
        next({ message: error.message });
    }
};