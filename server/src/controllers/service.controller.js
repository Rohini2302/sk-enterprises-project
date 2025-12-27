const { db } = require("../config/firebase");

const getServices = async (req, res) => {
  try {
    const servicesRef = db.ref('services');
    const snapshot = await servicesRef.once('value');
    const services = snapshot.val() || {};

    const serviceList = Object.keys(services).map(key => ({
      id: key,
      ...services[key]
    }));

    res.status(200).json({ services: serviceList });
  } catch (err) {
    console.error("Error in getServices:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const createService = async (req, res) => {
  try {
    const { name, status, lastChecked, assignedTeam } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    const servicesRef = db.ref('services');
    const newServiceRef = servicesRef.push();
    const serviceData = {
      name,
      status: status || 'operational',
      lastChecked: lastChecked || new Date().toISOString().split('T')[0],
      assignedTeam: assignedTeam || '',
      createdAt: new Date().toISOString(),
    };
    await newServiceRef.set(serviceData);

    console.log("Service created successfully:", newServiceRef.key, serviceData);
    res.status(201).json({ message: "Service created successfully", id: newServiceRef.key });
  } catch (err) {
    console.error("Error in createService:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const serviceRef = db.ref(`services/${id}`);
    const snapshot = await serviceRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Service not found" });
    }

    await serviceRef.update(updates);

    res.status(200).json({ message: "Service updated successfully" });
  } catch (err) {
    console.error("Error in updateService:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const serviceRef = db.ref(`services/${id}`);
    const snapshot = await serviceRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Service not found" });
    }

    await serviceRef.remove();

    res.status(200).json({ message: "Service deleted successfully" });
  } catch (err) {
    console.error("Error in deleteService:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { getServices, createService, updateService, deleteService };