const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middleware (The Security Checkpoint)
app.use(cors()); // Allows React to talk to us
app.use(express.json()); // Allows us to read JSON data

// 1. Connect to the Vault (MySQL)
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // Default XAMPP username
  password: '',      // Default XAMPP password (usually blank)
  database: 'science_lab' // The database you just created!
});

db.connect((err) => {
  if (err) {
    console.error('❌ Error connecting to MySQL:', err);
    return;
  }
  console.log('✅ Connected to MySQL Vault!');
});

// --- API ENDPOINTS (The Teller Windows) ---

// 2. Window #1: GET all history
app.get('/api/history', (req, res) => {
  const query = 'SELECT * FROM history ORDER BY created_at DESC';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 3. Window #2: POST (Save) new history
app.post('/api/history', (req, res) => {
  const { image_url, explanation } = req.body;
  const query = 'INSERT INTO history (image_url, explanation) VALUES (?, ?)';
  
  db.query(query, [image_url, explanation], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'History saved!', id: results.insertId });
  });
});

// 4. Window #3: DELETE all history
app.delete('/api/history', (req, res) => {
  const query = 'TRUNCATE TABLE history';
  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'All history cleared!' });
  });
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Bank Teller is awake and listening on http://localhost:${PORT}`);
});