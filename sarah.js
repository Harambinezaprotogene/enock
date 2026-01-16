//DATABASE CONNECTION
import express from 'express';
import mysql2 from 'mysql2';
const app = express();
app.use(express.json());
const port = 3000;
const db = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'testdb'
});
//INSERT DATA
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
    db.execute(sql, [name, email], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: 'User added', userId: results.insertId });
    });
});
//GET DATA
app.get('/users', (req, res) => {
    const sql = 'SELECT * FROM users';
    db.execute(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(results);
    });s
});
//Get DATA BY ID
app.get('/users/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM users WHERE id = ?';
    db.execute(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(results[0]);

    });

}); 








app.listen(port, () => {
    console.log(`Server running on port http://localhost:${port}`);
});






