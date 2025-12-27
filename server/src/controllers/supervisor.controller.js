const { db } = require("../config/firebase");

const getSupervisors = async (req, res) => {
  try {
    const supervisorsRef = db.ref('supervisors');
    const snapshot = await supervisorsRef.once('value');
    const supervisors = snapshot.val() || {};

    const supervisorList = Object.keys(supervisors).map(key => ({
      id: key,
      ...supervisors[key]
    }));

    res.status(200).json({ supervisors: supervisorList });
  } catch (err) {
    console.error("Error in getSupervisors:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const createSupervisor = async (req, res) => {
  try {
    const { name, email, phone, department } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    const supervisorsRef = db.ref('supervisors');
    const newSupervisorRef = supervisorsRef.push();
    const supervisorData = {
      name,
      email: email || '',
      phone: phone || '',
      department: department || '',
      createdAt: new Date().toISOString(),
    };
    await newSupervisorRef.set(supervisorData);

    console.log("Supervisor created successfully:", newSupervisorRef.key, supervisorData);
    res.status(201).json({ message: "Supervisor created successfully", id: newSupervisorRef.key });
  } catch (err) {
    console.error("Error in createSupervisor:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const updateSupervisor = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const supervisorRef = db.ref(`supervisors/${id}`);
    const snapshot = await supervisorRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Supervisor not found" });
    }

    await supervisorRef.update(updates);

    res.status(200).json({ message: "Supervisor updated successfully" });
  } catch (err) {
    console.error("Error in updateSupervisor:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const deleteSupervisor = async (req, res) => {
  try {
    const { id } = req.params;

    const supervisorRef = db.ref(`supervisors/${id}`);
    const snapshot = await supervisorRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Supervisor not found" });
    }

    await supervisorRef.remove();

    res.status(200).json({ message: "Supervisor deleted successfully" });
  } catch (err) {
    console.error("Error in deleteSupervisor:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { getSupervisors, createSupervisor, updateSupervisor, deleteSupervisor };