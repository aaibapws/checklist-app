const jwt = require('jsonwebtoken');
require('dotenv').config();

const login = (req, res) => {
    const { username, password } = req.body;

    if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
        const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: '30d' });

        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        });

        return res.json({ message: 'Login successful' });
    }

    return res.status(401).json({ error: 'Invalid credentials' });
};

const logout = (req, res) => {
    res.clearCookie('token');
    return res.json({ message: 'Logged out successfully' });
};

const checkAuth = (req, res) => {
    res.json({ authenticated: true });
};

module.exports = { login, logout, checkAuth };
