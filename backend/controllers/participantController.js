// participantController.js

const mongoose = require("mongoose");
const Participant = require("../models/Participants");

// ===== Ajouter un participant =====
exports.registerParticipant = async (req, res) => {
  console.log("BODY:", req.body);
  const { fullname, email, phone, formationId } = req.body;

  if (!fullname || !email || !phone || !formationId) {
    return res.status(400).json({ message: "Tous les champs sont requis" });
  }

  try {
    // Vérifier si email déjà existant
    const existing = await Participant.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Participant déjà inscrit" });
    }

    const participant = new Participant({
      fullname,
      email,
      phone,
      formationId: new mongoose.Types.ObjectId(formationId), // convert string to ObjectId
    });

    await participant.save();

    res.status(201).json({
      message: "Participant inscrit avec succès",
      participant,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===== Récupérer tous les participants =====
exports.getParticipants = async (req, res) => {
  try {
    const participants = await Participant.find().populate(
      "formationId",
      "title",
    );
    res.json(participants);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===== Récupérer un participant par son ID =====
exports.getParticipantById = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id).populate(
      "formationId",
      "title",
    );
    if (!participant)
      return res.status(404).json({ message: "Participant non trouvé" });
    res.json(participant);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===== Mettre à jour un participant =====
exports.updateParticipant = async (req, res) => {
  try {
    const updatedData = { ...req.body };
    if (req.body.formationId) {
      updatedData.formationId = new mongoose.Types.ObjectId(
        req.body.formationId,
      );
    }

    const updated = await Participant.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true },
    );

    if (!updated)
      return res.status(404).json({ message: "Participant non trouvé" });

    res.json({ message: "Participant mis à jour", updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===== Supprimer un participant =====
exports.deleteParticipant = async (req, res) => {
  try {
    const deleted = await Participant.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Participant non trouvé" });

    res.json({ message: "Participant supprimé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
