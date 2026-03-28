const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',          // your MySQL username
  password: 'mohit2005',  // your MySQL password
  database: 'police_station_db'
});

db.connect((err) => {
  if (err) {
    console.error('DB Connection Failed:', err);
  } else {
    console.log('MySQL Connected!');
  }
});

module.exports = db;