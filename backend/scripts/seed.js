const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("../src/models/User");
const Trip = require("../src/models/Trip");

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    await User.deleteMany();
    await Trip.deleteMany();

    const adminPass = await bcrypt.hash("admin123", 10);
    const admin = new User({
      name: "Admin",
      email: "admin@dropick.com",
      password: adminPass,
      role: "admin",
      balance: 1000
    });
    await admin.save();

    const userPass = await bcrypt.hash("user123", 10);
    const user = new User({
      name: "Test User",
      email: "user@dropick.com",
      password: userPass,
      role: "user",
      balance: 500
    });
    await user.save();

    const trips = [
      { from: "Kakinada", to: "Hyderabad", price: 200, image: "trip1.jpg" },
      { from: "Vizag", to: "Chennai", price: 300, image: "trip2.jpg" },
      { from: "Delhi", to: "Mumbai", price: 400, image: "trip3.jpg" }
    ];
    await Trip.insertMany(trips);

    console.log("✅ Seed completed");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
