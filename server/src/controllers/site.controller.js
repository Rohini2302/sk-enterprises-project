const { db } = require("../config/firebase");

const getSites = async (req, res) => {
  try {
    const sitesRef = db.ref('sites');
    const snapshot = await sitesRef.once('value');
    const sites = snapshot.val() || {};

    const siteList = Object.keys(sites).map(key => ({
      id: key,
      ...sites[key]
    }));

    res.status(200).json({ sites: siteList });
  } catch (err) {
    console.error("Error in getSites:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const createSite = async (req, res) => {
  try {
    const {
      name,
      clientName,
      location,
      areaSqft,
      siteManager,
      managerPhone,
      supervisor,
      supervisorPhone,
      contractValue,
      contractEndDate,
      services,
      staffDeployment,
      status
    } = req.body;

    if (!name || !clientName || !location || !areaSqft || !siteManager || !managerPhone || !supervisor || !supervisorPhone || !contractValue || !contractEndDate) {
      return res.status(400).json({ error: "All required fields are needed" });
    }

    const sitesRef = db.ref('sites');
    const newSiteRef = sitesRef.push();
    const siteData = {
      name,
      clientName,
      location,
      areaSqft: Number(areaSqft),
      siteManager,
      managerPhone,
      supervisor,
      supervisorPhone,
      contractValue: Number(contractValue),
      contractEndDate,
      services: services || [],
      staffDeployment: staffDeployment || [],
      status: status || 'active',
      createdAt: new Date().toISOString(),
    };
    await newSiteRef.set(siteData);

    console.log("Site created successfully:", newSiteRef.key, siteData);
    res.status(201).json({ message: "Site created successfully", id: newSiteRef.key });
  } catch (err) {
    console.error("Error in createSite:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const updateSite = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const siteRef = db.ref(`sites/${id}`);
    const snapshot = await siteRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Site not found" });
    }

    await siteRef.update(updates);

    res.status(200).json({ message: "Site updated successfully" });
  } catch (err) {
    console.error("Error in updateSite:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const deleteSite = async (req, res) => {
  try {
    const { id } = req.params;

    const siteRef = db.ref(`sites/${id}`);
    const snapshot = await siteRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Site not found" });
    }

    await siteRef.remove();

    res.status(200).json({ message: "Site deleted successfully" });
  } catch (err) {
    console.error("Error in deleteSite:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { getSites, createSite, updateSite, deleteSite };