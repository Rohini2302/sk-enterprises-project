const express = require("express");
const router = express.Router();

const { getUsers, createUser, updateUser, deleteUser, getEmployees, getClients, getSupervisor } = require("../controllers/user.controller");

// GET all users
router.get("/", getUsers);

// GET all employees
router.get("/employees", getEmployees);

// CREATE user
router.post("/", createUser);

// UPDATE user
router.put("/:email", updateUser);

// DELETE user
router.delete("/:email", deleteUser);

// GET clients for a user
router.get("/:userPath/clients", getClients);

// GET supervisor for a user
router.get("/:sanitizedEmail/supervisor", getSupervisor);

module.exports = router;