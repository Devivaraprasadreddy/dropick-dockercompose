const mongoose = require("mongoose");

const connectDB = async () => {
  let retries = 5;
  while (retries) {
    try {
      await mongoose.connect(process.env.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log("✅ MongoDB Connected");
      break;
    } catch (err) {
      console.error(`❌ MongoDB Connection Failed: ${err.message}`);
      retries -= 1;
      console.log(`Retries left: ${retries}`);
      await new Promise(res => setTimeout(res, 5000)); // wait 5s
    }
  }
  if (!retries) process.exit(1);
};

module.exports = connectDB;
