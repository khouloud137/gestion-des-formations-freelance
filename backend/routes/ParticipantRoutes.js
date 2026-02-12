const express = require("express");
const { registerParticipant } = require("../controllers/participantController");
const { getParticipants } = require("../controllers/participantController");
const { deleteParticipant } = require("../controllers/participantController");
const { getParticipantById } = require("../controllers/participantController");
const { updateParticipant } = require("../controllers/participantController");
const { protectAdmin } = require("../middleware/auth");

const router = express.Router();

router.post("/register", protectAdmin, registerParticipant);
router.get("/", protectAdmin, getParticipants);
router.delete("/:id", protectAdmin, deleteParticipant);
router.get("/:id", protectAdmin, getParticipantById);
router.put("/:id", protectAdmin, updateParticipant);



module.exports = router;
