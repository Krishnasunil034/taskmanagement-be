const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  startDate: {
    type: Number,
    required: true,
  },
  endDate: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
  percentage: {
    type: Number,
    required: true,
  },
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;

