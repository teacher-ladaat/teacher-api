export default function requireApiKey(req, res, next) {
    if (req.method === 'OPTIONS') return next();

    const key = req.get('x-api-key')?.trim();
    if (!key) return res.status(401).json({ message: 'Missing x-api-key header' });

    req.owner = key;
    next();
}
