const mongoose = require("mongoose");

const clubSchema = new mongoose.Schema({
  name: String,
  category: String,
  seats: Number
});

module.exports = mongoose.model("Club", clubSchema);