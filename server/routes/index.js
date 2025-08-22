const express = require('express');
const router = express.Router();

const leaderboardRouter = require('./leaderboard');
router.use(leaderboardRouter);

module.exports = router;
