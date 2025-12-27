const express = require("express");
const router = express.Router();

const { getClients, createClient, updateClient, deleteClient } = require("../controllers/client.controller");

// GET all clients
router.get("/", getClients);

// CREATE client
router.post("/", createClient);

// UPDATE client
router.put("/:id", updateClient);

// DELETE client
router.delete("/:id", deleteClient);

module.exports = router;