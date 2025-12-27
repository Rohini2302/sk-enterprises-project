const express = require("express");
const router = express.Router();

const { calculatePrice, getCalculations } = require("../controllers/calculator.controller");

// GET all calculations
router.get("/", getCalculations);

// CALCULATE price
router.post("/calculate", calculatePrice);

module.exports = router;