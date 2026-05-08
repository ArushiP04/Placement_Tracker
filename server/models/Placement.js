const mongoose = require("mongoose");

const placementSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  package: {
    type: String,
    required: true
  },
  year: {
    type: String,
    required: true
  },

  interviews: {
    type: Number,
    default: 0
  },

  stagesCleared: {
    type: Number,
    default: 0
  },

  currentStage: {
    type: String,
    default: "Applied"
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true   // 🔥 VERY IMPORTANT
  }

}, { timestamps: true }); // 🔥 adds createdAt, updatedAt

module.exports = mongoose.model("Placement", placementSchema);