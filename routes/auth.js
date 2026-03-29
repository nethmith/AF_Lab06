const express = require('express');
const jwt = require('jsonwebtoken');
const { users } = require('../data');
const { SECRET_KEY } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        // Generate JWT
        const token = jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

module.exports = router;
