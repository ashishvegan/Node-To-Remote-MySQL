const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: '192.168.7.10',
  user: 'cs22089',       // your MySQL username
  password: 'cs22089',        // your MySQL password
  database: 'cs22089'   // your database name
});

// Connect to MySQL
db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected...');
});

// Create table if not exists
db.query(`CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  age INT,
  city VARCHAR(100)
)`);

// API to insert data
app.post('/add', (req, res) => {
  const { name, age, city } = req.body;
  const sql = 'INSERT INTO users (name, age, city) VALUES (?, ?, ?)';
  db.query(sql, [name, age, city], (err, result) => {
    if (err) throw err;
    res.send('User added successfully!');
  });
});

// API to view all users
app.get('/users', (req, res) => {
  const sql = 'SELECT * FROM users';
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
