const express = require("express");
const router = express.Router();
const Club = require("../models/Club");

router.get("/", async (req, res) => {
  const clubs = await Club.find();
  res.json(clubs);
});

module.exports = router;