const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

// POST user
app.post('/users', (req, res) => {
  const { name, email } = req.body;

  db.query(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email],
    (err, result) => {
      if (err) {
        res.status(500).send(err);
      } else {
        res.send('Utilisateur ajouté');
      }
    }
  );
});
app.listen(3000, () => {
  console.log('Serveur lancé sur http://localhost:3000');
});