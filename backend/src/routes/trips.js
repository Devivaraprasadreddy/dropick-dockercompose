const express = require("express");
const Trip = require("../models/Trip");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  const trips = await Trip.find();
  res.json(trips);
});

router.post("/", auth, async (req, res) => {
  const { from, to, price, image } = req.body;
  const trip = new Trip({ from, to, price, image });
  await trip.save();
  res.json(trip);
});

module.exports = router;
