const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: "String",
  email: "String",
  phone: "String",
});

module.exports = mongoose.model("LEARN1", userSchema);
