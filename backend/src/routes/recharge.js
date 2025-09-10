const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const { amount } = req.body;
  const user = await User.findById(req.user.id);
  user.balance += amount;
  await user.save();
  res.json({ msg: "Recharged", balance: user.balance });
});

module.exports = router;
