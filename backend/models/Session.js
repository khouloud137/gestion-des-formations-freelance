const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
  {
    formation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Formation",
      required: true,
    },
    date: { type: Date, required: true },
    startHour: { type: String },
    endHour: { type: String },
    room: { type: String },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Session", sessionSchema);
