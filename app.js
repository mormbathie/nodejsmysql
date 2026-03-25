const express = require('express');
const db = require('./db');

const app = express();

app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

app.listen(3000, () => {
  console.log('Serveur lancé sur http://localhost:3000');
});