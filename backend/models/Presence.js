const mongoose = require("mongoose");

const presenceSchema = new mongoose.Schema(
  {
    participant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Participant",
      required: true,
    },
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      required: true,
    },
    status: {
      type: String,
      enum: ["present", "absent"],
      default: "present",
    },
    note: { type: String },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Presence", presenceSchema);
