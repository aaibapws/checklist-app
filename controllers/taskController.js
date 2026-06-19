const db = require('../data/db');

const getTasks = (req, res) => {
    const data = db.readDb();
    res.json(data.tasks);
};

const createTask = (req, res) => {
    const { title, description, category, progress } = req.body;
    const data = db.readDb();
    
    const newTask = {
        id: Date.now().toString(),
        title: title || 'Untitled',
        description: description || '',
        category: category || 'General',
        progress: progress ? parseInt(progress, 10) : 0,
        createdAt: new Date().toISOString()
    };
    
    data.tasks.push(newTask);
    db.writeDb(data);
    res.status(201).json(newTask);
};

const updateTask = (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const data = db.readDb();
    
    const taskIndex = data.tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }
    
    // Ensure progress is an integer
    if (updates.progress !== undefined) {
        updates.progress = parseInt(updates.progress, 10);
    }
    
    data.tasks[taskIndex] = { ...data.tasks[taskIndex], ...updates };
    db.writeDb(data);
    
    res.json(data.tasks[taskIndex]);
};

const deleteTask = (req, res) => {
    const { id } = req.params;
    const data = db.readDb();
    
    data.tasks = data.tasks.filter(t => t.id !== id);
    db.writeDb(data);
    
    res.json({ message: 'Task deleted' });
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
