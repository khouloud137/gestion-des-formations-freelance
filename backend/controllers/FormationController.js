const Formation = require("../models/Formation.Model");

exports.createFormation = async (req, res) => {
  try {
    const formation = new Formation(req.body);

    await formation.save();
    console.log(req.body);
    res.status(201).json(formation);
  } catch (err) {
    console.log(err); 
    res.status(400).json({ message: err.message });
  }
};

exports.getFormations = async (req, res) => {
  try {
    const formations = await Formation.find();
    res.json(formations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getFormationById = async (req, res) => {
  try {
    const formation = await Formation.findById(req.params.id);
    if (!formation) {
      return res.status(404).json({ message: "Formation not found" });
    }
    res.json(formation);
  } catch (err) {
    res.status(404).json({ message: "Formation not found" });
  }
};

exports.updateFormation = async (req, res) => {
  try {
    const updated = await Formation.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteFormation = async (req, res) => {
  try {
    await Formation.findByIdAndDelete(req.params.id);
    res.json({ message: "Formation deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
