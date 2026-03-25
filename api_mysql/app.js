const express = require('express');
const db = require('./config/db');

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

// PUT user
app.put('/users/:id', (req, res) => {
  const { name, email } = req.body;
  const id = req.params.id;

  db.query(
    'UPDATE users SET name=?, email=? WHERE id=?',
    [name, email, id],
    (err, result) => {
      if (err) {
        res.status(500).send(err);
      } else {
        res.send('Utilisateur modifié');
      }
    }
  );
});
// DELETE user
app.delete('/users/:id', (req, res) => {
  const id = req.params.id;

  db.query('DELETE FROM users WHERE id=?', [id], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.send('Utilisateur supprimé');
    }
  });
});
app.listen(3000, () => {
  console.log('Serveur lancé sur http://localhost:3000');
});