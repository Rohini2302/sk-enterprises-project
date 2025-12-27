const { db } = require("../config/firebase");

const getAlerts = async (req, res) => {
  try {
    const alertsRef = db.ref('alerts');
    const snapshot = await alertsRef.once('value');
    const alerts = snapshot.val() || {};

    const alertList = Object.keys(alerts).map(key => ({
      id: key,
      ...alerts[key]
    }));

    res.status(200).json({ alerts: alertList });
  } catch (err) {
    console.error("Error in getAlerts:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const createAlert = async (req, res) => {
  try {
    const { title, description, severity, status, date, reportedBy, site, photos, assignedTo } = req.body;

    if (!title || !severity) {
      return res.status(400).json({ error: "Title and severity are required" });
    }

    const alertsRef = db.ref('alerts');
    const newAlertRef = alertsRef.push();
    const alertData = {
      title,
      description: description || '',
      severity,
      status: status || 'open',
      date: date || new Date().toISOString().split('T')[0],
      reportedBy: reportedBy || '',
      site: site || '',
      photos: photos || [],
      assignedTo: assignedTo || '',
      createdAt: new Date().toISOString(),
    };
    await newAlertRef.set(alertData);

    console.log("Alert created successfully:", newAlertRef.key, alertData);
    res.status(201).json({ message: "Alert created successfully", id: newAlertRef.key });
  } catch (err) {
    console.error("Error in createAlert:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const updateAlert = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const alertRef = db.ref(`alerts/${id}`);
    const snapshot = await alertRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Alert not found" });
    }

    await alertRef.update(updates);

    res.status(200).json({ message: "Alert updated successfully" });
  } catch (err) {
    console.error("Error in updateAlert:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const deleteAlert = async (req, res) => {
  try {
    const { id } = req.params;

    const alertRef = db.ref(`alerts/${id}`);
    const snapshot = await alertRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Alert not found" });
    }

    await alertRef.remove();

    res.status(200).json({ message: "Alert deleted successfully" });
  } catch (err) {
    console.error("Error in deleteAlert:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { getAlerts, createAlert, updateAlert, deleteAlert };