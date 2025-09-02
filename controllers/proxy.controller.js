import axios from 'axios';

export const getFromOtherServer = async (req, res, next) => {
    const { url, method } = req;

    try {
        const response = await axios({
            method,
            url: `https://events-api-m6pw.onrender.com/${url}`
        });
        res.set('Content-Type', response.headers['content-type']); // הגדר את סוג התוכן
        res.send(response.data); // שלח את התמונה ללקוח
    } catch (error) {
        console.log(error);
        next({ message: 'Error fetching image' });
    }
};