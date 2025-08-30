const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost', // Your MySQL host (e.g., localhost)
  user: 'root', // Your MySQL username
  password: 'nnrg@2231', // Your MySQL password
  database: 'clockworkfocus', // The name of your MySQL database
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});
