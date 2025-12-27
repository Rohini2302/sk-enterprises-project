const express = require("express");
const router = express.Router();

const { getSupervisors, createSupervisor, updateSupervisor, deleteSupervisor } = require("../controllers/supervisor.controller");

// GET all supervisors
router.get("/", getSupervisors);

// CREATE supervisor
router.post("/", createSupervisor);

// UPDATE supervisor
router.put("/:id", updateSupervisor);

// DELETE supervisor
router.delete("/:id", deleteSupervisor);

module.exports = router;