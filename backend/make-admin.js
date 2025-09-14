require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

async function run() {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI missing in .env");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI, {});

  const email = "admin@ecohack.local";
  const u = await User.findOne({ email });
  if (!u) {
    console.error("Admin user not found:", email);
    await mongoose.disconnect();
    process.exit(1);
  }

  if (u.isAdmin) {
    console.log("User is already admin:", email);
    await mongoose.disconnect();
    process.exit(0);
  }

  u.isAdmin = true;
  await u.save();
  console.log("Updated admin -> isAdmin:true for", email);

  await mongoose.disconnect();
  process.exit(0);
}

run().catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
