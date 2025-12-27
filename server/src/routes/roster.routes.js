const express = require("express");
const router = express.Router();

const { getRoster, createRosterEntry, updateRosterEntry, deleteRosterEntry } = require("../controllers/roster.controller");

// GET all roster entries
router.get("/", getRoster);

// CREATE roster entry
router.post("/", createRosterEntry);

// UPDATE roster entry
router.put("/:id", updateRosterEntry);

// DELETE roster entry
router.delete("/:id", deleteRosterEntry);

module.exports = router;