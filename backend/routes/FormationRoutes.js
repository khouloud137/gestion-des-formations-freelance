const express = require("express");
const {
  createFormation,
  getFormations,
  getFormationById,
  updateFormation,
  deleteFormation,
} = require("../controllers/FormationController");

const { protectAdmin } = require("../middleware/auth");

const router = express.Router();

router.post("/", protectAdmin, createFormation);
router.get("/", getFormations);
router.get("/:id", getFormationById);
router.put("/:id", protectAdmin, updateFormation);
router.delete("/:id", protectAdmin, deleteFormation);

module.exports = router;
