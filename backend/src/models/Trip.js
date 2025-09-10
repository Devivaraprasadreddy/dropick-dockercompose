const mongoose = require("mongoose");

const TripSchema = new mongoose.Schema({
  from: String,
  to: String,
  price: Number,
  image: String
});

module.exports = mongoose.model("Trip", TripSchema);
