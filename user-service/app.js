const express = require('express');
const app = express();
app.use(express.json());

// In-memory database (for simplicity)
const users = [];

// Endpoint: User registration
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).send({ error: 'Username and password required.' });
    }
    if (users.find(u => u.username === username)) {
        return res.status(409).send({ error: 'User already exists.' });
    }
    const newUser = { id: users.length + 1, username, password }; // Note: Never store plain text passwords!
    users.push(newUser);
    console.log('Registered new user:', username);
    res.status(201).send({ id: newUser.id, username: newUser.username });
});

// Endpoint: User login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        console.log('User login successful:', username);
        res.status(200).send({ message: 'Login successful', token: 'fake-jwt-token' });
    } else {
        res.status(401).send({ error: 'Invalid credentials.' });
    }
});

// Endpoint: Health check
app.get('/health', (req, res) => {
    res.status(200).send({ status: 'UP' });
});

const port = 5001;
const server = app.listen(port, () => {
    console.log(`User Service listening on port ${port}`);
});

module.exports = { app, server, users }; // Export for testing