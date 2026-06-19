require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const db = require('./data/db');
const { redirectIfUnauthenticated } = require('./middleware/auth');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database
db.initDb();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Protect the main app routes
app.get('/', redirectIfUnauthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/index.html', redirectIfUnauthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Let login.html and other public assets be accessed freely
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Endpoint to export database file
app.get('/api/export', require('./middleware/auth').authenticate, (req, res) => {
    const dbPath = path.join(__dirname, 'data', 'database.json');
    res.download(dbPath, 'database_backup.json');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
