const express = require("express");
const router = express.Router();

const { getSites, createSite, updateSite, deleteSite } = require("../controllers/site.controller");

// GET all sites
router.get("/", getSites);

// CREATE site
router.post("/", createSite);

// UPDATE site
router.put("/:id", updateSite);

// DELETE site
router.delete("/:id", deleteSite);

module.exports = router;