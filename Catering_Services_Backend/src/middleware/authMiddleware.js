const jwt = require('jsonwebtoken');

// JWT verification middleware
module.exports = (req, res, next) => {
    // First, check for token in Authorization header
    let token = req.header('Authorization')?.replace('Bearer ', '');

    // If not found, check in cookies
    //console.log(req.cookies);
    if (!token && req.cookies?.authToken) {
        token = req.cookies.authToken;
    }

    if (!token) {
        return res.status(401).json({ error: 'Access denied, no token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId; // Set the userId from the token
        next(); // Proceed to the next middleware or route handler
    } catch (err) {
        return res.status(401).json({ error: 'Invalid or expired token, Login Again!' });
    }
};

