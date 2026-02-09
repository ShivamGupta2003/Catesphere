const jwt = require('jsonwebtoken');

// JWT verification middleware
module.exports = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ error: 'Access denied, no token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;  // Set the userId from the token
        next();  // Proceed to the next middleware or route handler
    } catch (err) {
        res.status(400).json({ error: 'Invalid token' });
    }
};
