const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend files (like index.html, style.css, script.js)
app.use(express.static(__dirname));

// MySQL Connection
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'course_management_db'
};

const db = mysql.createConnection(dbConfig);
let dbConnected = false;

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL database (make sure your MySQL server is running and credentials are correct): ', err.message);
        return;
    }
    dbConnected = true;
    console.log('Connected to MySQL database.');
});

db.on('error', (err) => {
    console.error('MySQL error:', err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        dbConnected = false;
    }
});

// Get all data (students, titles and courses)
app.get('/api/data', (req, res) => {
    if (!dbConnected) {
        return res.status(500).json({ error: 'Database connection failed. Please check MySQL server and credentials.' });
    }

    const data = {};

    db.query('SELECT * FROM students', (err, students) => {
        if (err) return res.status(500).json({ error: err.message });
        data.students = students;

        db.query('SELECT * FROM course_titles', (err, courseTitles) => {
            if (err) return res.status(500).json({ error: err.message });
            data.courseTitles = courseTitles;

            db.query('SELECT * FROM courses', (err, courses) => {
                if (err) return res.status(500).json({ error: err.message });
                data.courses = courses.map(t => ({
                    ...t,
                    completed: t.completed === 1 // Convert tinyint to boolean
                }));
                
                res.json(data);
            });
        });
    });
});

// Update a course
app.post('/api/courses/update', (req, res) => {
    if (!dbConnected) {
        return res.status(500).json({ error: 'Database connection failed.' });
    }

    const { id, title_id, completed } = req.body;
    
    const completedVal = completed ? 1 : 0;

    const query = 'UPDATE courses SET title_id = ?, completed = ? WHERE id = ?';
    db.query(query, [title_id, completedVal, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, message: 'course updated successfully' });
    });
});

// Admin Login
app.post('/api/login', (req, res) => {
    if (!dbConnected) {
        return res.status(500).json({ error: 'Database connection failed.' });
    }

    const { username, password } = req.body;

    const query = 'SELECT * FROM admins WHERE username = ? AND password = ?';
    db.query(query, [username, password], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        
        if (results.length > 0) {
            res.json({ success: true, message: 'Login successful' });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});