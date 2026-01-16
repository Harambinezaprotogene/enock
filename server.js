import express from 'express';
import mysql from 'mysql2';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
app.use(express.json());

// For ES module path support
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'testdb'
});

db.connect(err => {
    if (err) {
        console.log('Database error:', err);
    } else {
        console.log('MySQL connected');
    }
});

/* =====================
   CRUD API
===================== */

// CREATE
app.post('/users', (req, res) => {
    const { Name, email } = req.body;
    db.query(
        'INSERT INTO users (Name, email) VALUES (?, ?)',
        [Name, email],
        () => res.json({ message: 'User added' })
    );
});

// READ
app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, result) => {
        res.json(result);
    });
});

// UPDATE
app.put('/users/:id', (req, res) => {
    const { Name, email } = req.body;
    const { id } = req.params;
    db.query(
        'UPDATE users SET Name=?, email=? WHERE id=?',
        [Name, email, id],
        () => res.json({ message: 'User updated' })
    );
});

// DELETE
app.delete('/users/:id', (req, res) => {
    db.query(
        'DELETE FROM users WHERE id=?',
        [req.params.id],
        () => res.json({ message: 'User deleted' })
    );
});

// Server
app.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});
