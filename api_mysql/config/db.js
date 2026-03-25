const mysql = require('mysql2');

// connexion
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'testuser',
  password: 'testpass',
  database: 'testdb'
});

// tester connexion
connection.connect((err) => {
  if (err) {
    console.error('Erreur de connexion :', err);
    return;
  }
  console.log('Connecté à MySQL !');
});

// requête test
connection.query('SELECT * FROM users', (err, results) => {
  if (err) {
    console.log(err);
  } else {
    console.log(results);
  }
});

module.exports = connection;