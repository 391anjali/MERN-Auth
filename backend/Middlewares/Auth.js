const jwt = require('jsonwebtoken');

const ensureAuthenticated = (req, res, next) => {

    const authHeader = req.headers['authorization'];

    // अगर token नहीं आया
    if (!authHeader) {
        return res.status(403).json({
            message: 'Unauthorized, JWT token is required'
        });
    }

    // Bearer token ko split karke sirf token nikalna
    const token = authHeader.split(' ')[1];

    try {
        // token verify
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // user data request me add
        req.user = decoded;

        // next middleware / route
        next();

    } catch (err) {
        return res.status(403).json({
            message: 'Unauthorized, JWT token wrong or expired'
        });
    }
}

module.exports = ensureAuthenticated;