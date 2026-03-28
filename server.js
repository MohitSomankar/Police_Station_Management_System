const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// ========== OFFICERS ==========
app.get('/officers', (req, res) => {
  db.query('SELECT * FROM Officer', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post('/officers', (req, res) => {
  const { Officer_ID, Name, DOJ, Rank_Name, Address, Station_ID } = req.body;
  const sql = 'INSERT INTO Officer VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [Officer_ID, Name, DOJ, Rank_Name, Address, Station_ID], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Officer added!' });
  });
});

app.delete('/officers/:id', (req, res) => {
  db.query('DELETE FROM Officer WHERE Officer_ID = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Officer deleted!' });
  });
});

// ========== CASES ==========
app.get('/cases', (req, res) => {
  db.query('SELECT * FROM Case_Details', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post('/cases', (req, res) => {
  const { Case_ID, Description, Date_Filed, FIR_No, Station_ID } = req.body;
  const sql = 'INSERT INTO Case_Details VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [Case_ID, Description, Date_Filed, FIR_No, Station_ID], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Case added!' });
  });
});

app.delete('/cases/:id', (req, res) => {
  db.query('DELETE FROM Case_Details WHERE Case_ID = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Case deleted!' });
  });
});

// ========== VICTIMS ==========
app.get('/victims', (req, res) => {
  db.query('SELECT * FROM Victim', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post('/victims', (req, res) => {
  const { Victim_ID, Name, Address, Case_ID } = req.body;
  db.query('INSERT INTO Victim VALUES (?, ?, ?, ?)',
    [Victim_ID, Name, Address, Case_ID], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Victim added!' });
  });
});

// ========== SUSPECTS ==========
app.get('/suspects', (req, res) => {
  db.query('SELECT * FROM Suspect', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post('/suspects', (req, res) => {
  const { Suspect_ID, Name, Address, Contact, Charges, Case_ID } = req.body;
  db.query('INSERT INTO Suspect VALUES (?, ?, ?, ?, ?, ?)',
    [Suspect_ID, Name, Address, Contact, Charges, Case_ID], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Suspect added!' });
  });
});

// ========== JOIN QUERY ==========
app.get('/officer-cases', (req, res) => {
  const sql = `
    SELECT Officer.Name AS OfficerName, Case_Details.Description, Case_Details.FIR_No
    FROM Officer
    JOIN Assigned_To ON Officer.Officer_ID = Assigned_To.Officer_ID
    JOIN Case_Details ON Assigned_To.Case_ID = Case_Details.Case_ID
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// UPDATE Officer
app.put('/officers/:id', (req, res) => {
  const { Name, DOJ, Rank_Name, Address } = req.body;
  const sql = `UPDATE Officer SET Name=?, DOJ=?, Rank_Name=?, Address=? 
               WHERE Officer_ID=?`;
  db.query(sql, [Name, DOJ, Rank_Name, Address, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Officer updated!' });
  });
});

// UPDATE Case
app.put('/cases/:id', (req, res) => {
  const { Description, Date_Filed, FIR_No } = req.body;
  const sql = `UPDATE Case_Details SET Description=?, Date_Filed=?, FIR_No=? 
               WHERE Case_ID=?`;
  db.query(sql, [Description, Date_Filed, FIR_No, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Case updated!' });
  });
});

// UPDATE Victim
app.put('/victims/:id', (req, res) => {
  const { Name, Address, Case_ID } = req.body;
  const sql = `UPDATE Victim SET Name=?, Address=?, Case_ID=? 
               WHERE Victim_ID=?`;
  db.query(sql, [Name, Address, Case_ID, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Victim updated!' });
  });
});

// UPDATE Suspect
app.put('/suspects/:id', (req, res) => {
  const { Name, Address, Contact, Charges, Case_ID } = req.body;
  const sql = `UPDATE Suspect SET Name=?, Address=?, Contact=?, Charges=?, 
               Case_ID=? WHERE Suspect_ID=?`;
  db.query(sql, [Name, Address, Contact, Charges, Case_ID, req.params.id], 
  (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Suspect updated!' });
  });
});

// SEARCH Officers by Name or ID
app.get('/officers/search/:query', (req, res) => {
  const q = `%${req.params.query}%`;
  const sql = `SELECT * FROM Officer 
               WHERE Name LIKE ? 
               OR Officer_ID LIKE ? 
               OR Rank_Name LIKE ?`;
  db.query(sql, [q, q, q], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// SEARCH Cases by Description, FIR or ID
app.get('/cases/search/:query', (req, res) => {
  const q = `%${req.params.query}%`;
  const sql = `SELECT * FROM Case_Details 
               WHERE Description LIKE ? 
               OR FIR_No LIKE ? 
               OR Case_ID LIKE ?`;
  db.query(sql, [q, q, q], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// SEARCH Victims by Name or ID
app.get('/victims/search/:query', (req, res) => {
  const q = `%${req.params.query}%`;
  const sql = `SELECT * FROM Victim 
               WHERE Name LIKE ? 
               OR Victim_ID LIKE ?`;
  db.query(sql, [q, q], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// SEARCH Suspects by Name, Charges or ID
app.get('/suspects/search/:query', (req, res) => {
  const q = `%${req.params.query}%`;
  const sql = `SELECT * FROM Suspect 
               WHERE Name LIKE ? 
               OR Charges LIKE ? 
               OR Suspect_ID LIKE ?`;
  db.query(sql, [q, q, q], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));