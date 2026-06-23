require( 'dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: parse JSON request bodies
app.use(express.json());

//Bonus: custom middleware to log every request
app.use((req, res, next) => { 
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Serve static HTML file at /
app.use(express.static(path.join(__dirname, 'public')));

// GET /api -> accepts {name, email }, responds with greeting
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Both name and email are required.'});
     }
     res.send(`Hello, ${name}!`);
});

//Get /user/:id _> returns user profile message
app.get(`/user/:id`, (req, res) => {
    const { id } = req.params;
    res.send(`User ${id} profile`);
});

//start server
app.listen(PORT, () => {
    console.log(`Server running on htpp://localhost:${PORT}`);
});

//Get /api _> simple text response
app.get('/api', (req, res) => {
    res.send('My Week 2 API!');
});