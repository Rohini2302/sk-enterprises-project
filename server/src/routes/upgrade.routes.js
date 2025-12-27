const express = require("express");
const router = express.Router();

const { upgradeUserRole, migrateData } = require("../controllers/upgrade.controller");

// UPGRADE user role
router.post("/role", upgradeUserRole);

// MIGRATE data
router.post("/migrate", migrateData);

module.exports = router;