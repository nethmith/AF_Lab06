const jwt = require('jsonwebtoken');
const SECRET_KEY = 'super_secret_key_for_jwt'; // normally in env

const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (authHeader) {
        // Bearer <token>
        const token = authHeader.split(' ')[1];

        jwt.verify(token, SECRET_KEY, (err, user) => {
            if (err) {
                return res.status(403).json({ message: 'Forbidden: Invalid token' });
            }

            req.user = user;
            next();
        });
    } else {
        res.status(401).json({ message: 'Unauthorized: Missing token' });
    }
};

module.exports = { authenticateJWT, SECRET_KEY };
