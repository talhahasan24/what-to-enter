const express = require('express');
const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sample data
const users = [
    { id: 1, name: 'Talha Hasan', email: 'talha@example.com' },
    { id: 2, name: 'Abdullah Hasan', email: 'abdullah@example.com' },
    { id: 3, name: 'Rameen Hasan', email: 'rameen@example.com' }
];

// Routes

// GET /api/users - Get all users
app.get('/api/users', (req, res) => {
    res.json({
        success: true,
        users: users
    });
});

// GET /api/users/:id - Get user by ID
app.get('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }
    
    res.json({
        success: true,
        user: user
    });
});

// POST /api/users - Add new user
app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: 'Name and email are required'
        });
    }
    
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email
    };
    
    users.push(newUser);
    
    res.status(201).json({
        success: true,
        user: newUser
    });
});

// GET /api/message - Welcome message
app.get('/api/message', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Lecture 5 Application!'
    });
});

// GET /api/time - Get current server time
app.get('/api/time', (req, res) => {
    res.json({
        success: true,
        time: new Date().toLocaleString(),
        timestamp: Date.now()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});