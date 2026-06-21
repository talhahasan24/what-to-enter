const express = require('express');
const app = express();
const PORT = 5001;  // Different port to avoid conflict

// Middleware
app.use(express.json());

// Sample data
const testCases = [
    { id: 1, title: 'Login Test', description: 'Test user login functionality', status: 'Passed' },
    { id: 2, title: 'Registration Test', description: 'Test user registration', status: 'Failed' },
    { id: 3, title: 'API Test', description: 'Test API endpoints', status: 'Passed' }
];

// GET /testcases - Get all test cases
app.get('/testcases', (req, res) => {
    res.json({
        success: true,
        testCases: testCases
    });
});

// GET /testcases/:id - Get test case by ID
app.get('/testcases/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const testCase = testCases.find(t => t.id === id);
    
    if (!testCase) {
        return res.status(404).json({
            success: false,
            message: 'Test case not found'
        });
    }
    
    res.json({
        success: true,
        testCase: testCase
    });
});

// POST /testcases - Add new test case
app.post('/testcases', (req, res) => {
    const { title, description, status } = req.body;
    
    if (!title || !description) {
        return res.status(400).json({
            success: false,
            message: 'Title and description are required'
        });
    }
    
    const newTestCase = {
        id: testCases.length + 1,
        title: title,
        description: description,
        status: status || 'Pending'
    };
    
    testCases.push(newTestCase);
    
    res.status(201).json({
        success: true,
        testCase: newTestCase
    });
});

// PUT /testcases/:id - Update test case
app.put('/testcases/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const testCase = testCases.find(t => t.id === id);
    
    if (!testCase) {
        return res.status(404).json({
            success: false,
            message: 'Test case not found'
        });
    }
    
    const { title, description, status } = req.body;
    if (title) testCase.title = title;
    if (description) testCase.description = description;
    if (status) testCase.status = status;
    
    res.json({
        success: true,
        testCase: testCase
    });
});

// GET /status - Get all possible statuses
app.get('/status', (req, res) => {
    const statuses = ['Passed', 'Failed', 'Pending', 'In Progress'];
    res.json({
        success: true,
        statuses: statuses
    });
});

// GET /summary - Get test case summary
app.get('/summary', (req, res) => {
    const total = testCases.length;
    const passed = testCases.filter(t => t.status === 'Passed').length;
    const failed = testCases.filter(t => t.status === 'Failed').length;
    const pending = testCases.filter(t => t.status === 'Pending').length;
    
    res.json({
        success: true,
        summary: {
            total: total,
            passed: passed,
            failed: failed,
            pending: pending
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});