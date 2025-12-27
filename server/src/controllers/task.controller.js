const { db } = require("../config/firebase");

const getTasks = async (req, res) => {
  try {
    const tasksRef = db.ref('tasks');
    const snapshot = await tasksRef.once('value');
    const tasks = snapshot.val() || {};

    const taskList = Object.keys(tasks).map(key => ({
      id: key,
      ...tasks[key]
    }));

    res.status(200).json({ tasks: taskList });
  } catch (err) {
    console.error("Error in getTasks:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, priority, status, deadline, dueDateTime, siteId, attachments, hourlyUpdates } = req.body;

    if (!title || !assignedTo || !siteId) {
      return res.status(400).json({ error: "Title, assignedTo, and siteId are required" });
    }

    const tasksRef = db.ref('tasks');
    const newTaskRef = tasksRef.push();
    await newTaskRef.set({
      title,
      description: description || '',
      assignedTo,
      priority: priority || 'medium',
      status: status || 'pending',
      deadline,
      dueDateTime,
      siteId,
      attachments: attachments || [],
      hourlyUpdates: hourlyUpdates || [],
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({ message: "Task created successfully", id: newTaskRef.key });
  } catch (err) {
    console.error("Error in createTask:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const taskRef = db.ref(`tasks/${id}`);
    const snapshot = await taskRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Task not found" });
    }

    await taskRef.update(updates);

    res.status(200).json({ message: "Task updated successfully" });
  } catch (err) {
    console.error("Error in updateTask:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const taskRef = db.ref(`tasks/${id}`);
    const snapshot = await taskRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Task not found" });
    }

    await taskRef.remove();

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error("Error in deleteTask:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };