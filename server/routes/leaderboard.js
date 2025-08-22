const express = require('express');
const router = express.Router();
const Score = require('../models/Score');

// GET /api/leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const topScores = await Score.find({})
      .sort({ wpm: -1 })
      .limit(10)
      .select('username wpm accuracy');
    res.json(topScores);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

module.exports = router;
