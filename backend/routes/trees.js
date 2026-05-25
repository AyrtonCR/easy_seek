const express = require('express');
const router = express.Router();
const Tree = require('../models/Tree');

// Fetch all trees with optional query filtering
router.get('/', async (req, res) => {
  try {
    let query = {};
    if (req.query.type && req.query.type !== 'All') {
      query.type = req.query.type;
    }
    if (req.query.status && req.query.status !== 'All') {
      query.status = req.query.status;
    }
    const trees = await Tree.find(query);
    res.json(trees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
  });

module.exports = router;