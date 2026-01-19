const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');

const app = express();
const adapter = new FileSync('db.json');
const db = low(adapter);

// Set defaults if file is empty
db.defaults({ users: [], messages: [] }).write();

app.use(cors());
app.use(bodyParser.json());

// Log requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Routes

// Register
app.post('/register', (req, res) => {
    const { name, email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    const existingUser = db.get('users').find({ email: email }).value();

    if (existingUser) {
        return res.status(400).json({ error: 'Email already exists' });
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password
    };

    db.get('users').push(newUser).write();

    res.status(201).json(newUser);
});

// Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    const user = db.get('users').find({ email: email, password: password }).value();

    if (user) {
        // Return user without password
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

// Post Message
app.post('/messages', (req, res) => {
    const messageData = req.body;

    const newMessage = {
        id: Date.now(),
        ...messageData
    };

    db.get('messages').push(newMessage).write();

    res.status(201).json(newMessage);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
