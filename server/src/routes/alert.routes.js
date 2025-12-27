const express = require("express");
const router = express.Router();

const { getAlerts, createAlert, updateAlert, deleteAlert } = require("../controllers/alert.controller");

// GET all alerts
router.get("/", getAlerts);

// CREATE alert
router.post("/", createAlert);

// UPDATE alert
router.put("/:id", updateAlert);

// DELETE alert
router.delete("/:id", deleteAlert);

module.exports = router;