const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /users  (protected)
router.get('/', (req, res) => {
  db.all('SELECT id, email, role, created_at FROM users ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json(rows);
  });
});

// DELETE /users/:id (protected)
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM users WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (this.changes === 0) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Deleted' });
  });
});

module.exports = router;
