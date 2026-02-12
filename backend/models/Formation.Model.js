const mongoose = require("mongoose");

const formationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String },
    description: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    duration: { type: Number, required: true },
    price: { type: Number, required: true },
    level: {
      type: String,
      enum: ["débutant", "intermédiaire", "avancé"],
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Formation", formationSchema);
