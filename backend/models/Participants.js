const mongoose = require("mongoose");

const participantSchema = new mongoose.Schema(
  {
    fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    formationId: { type: mongoose.Schema.Types.ObjectId, ref: "Formation", required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Participant", participantSchema);