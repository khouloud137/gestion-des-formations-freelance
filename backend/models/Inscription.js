const inscriptionSchema = new mongoose.Schema({
  formation: { type: mongoose.Schema.Types.ObjectId, ref: "Formation" },
  participant: { type: mongoose.Schema.Types.ObjectId, ref: "Participant" },
  date: { type: Date, default: Date.now },
  status: { type: String, default: "inscrit" },
});
module.exports = mongoose.model("Inscription", inscriptionSchema);