const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'database.json');

// Initialize DB if it doesn't exist
const initDb = () => {
    if (!fs.existsSync(dbPath)) {
        fs.writeFileSync(dbPath, JSON.stringify({ tasks: [] }, null, 2));
    }
};

const readDb = () => {
    initDb();
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
};

const writeDb = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

module.exports = {
    initDb,
    readDb,
    writeDb
};
