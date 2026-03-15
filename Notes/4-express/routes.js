// routes.js
const express = require('express');
const router = express.Router();

router.get('/users/:id', (req, res) => {
  const id = req.params.id;
  res.json({ id, name: 'Demo User' });
});

module.exports = router;

// In main server file:
// const userRoutes = require('./routes');
// app.use('/app1', userRoutes);