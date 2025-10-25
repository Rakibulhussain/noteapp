const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true }, // store as plaintext for demo only (not secure)
});

module.exports = mongoose.model("User", userSchema);
