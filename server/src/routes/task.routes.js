const express = require("express");
const router = express.Router();

const { getTasks, createTask, updateTask, deleteTask } = require("../controllers/task.controller");

// GET all tasks
router.get("/", getTasks);

// CREATE task
router.post("/", createTask);

// UPDATE task
router.put("/:id", updateTask);

// DELETE task
router.delete("/:id", deleteTask);

module.exports = router;