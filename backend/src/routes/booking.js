const express = require("express");
const Booking = require("../models/Booking");
const Trip = require("../models/Trip");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { tripId } = req.body;
    const trip = await Trip.findById(tripId);
    const user = await User.findById(req.user.id);

    if (!trip) return res.status(404).json({ msg: "Trip not found" });
    if (user.balance < trip.price)
      return res.status(400).json({ msg: "Insufficient balance" });

    user.balance -= trip.price;
    await user.save();

    const booking = new Booking({ user: user.id, trip: trip.id });
    await booking.save();

    res.json({ msg: "Booking successful", booking, balance: user.balance });
  } catch (err) {
    res.status(500).send("Server error");
  }
});

router.get("/", auth, async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id }).populate("trip");
  res.json(bookings);
});

module.exports = router;
