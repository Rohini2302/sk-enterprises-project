const { db } = require("../config/firebase");

const getClients = async (req, res) => {
  try {
    const clientsRef = db.ref('clients');
    const snapshot = await clientsRef.once('value');
    const clients = snapshot.val() || {};

    const clientList = Object.keys(clients).map(key => ({
      id: key,
      ...clients[key]
    }));

    res.status(200).json({ clients: clientList });
  } catch (err) {
    console.error("Error in getClients:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const createClient = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    const clientsRef = db.ref('clients');
    const newClientRef = clientsRef.push();
    const clientData = {
      name,
      email: email || '',
      phone: phone || '',
      address: address || '',
      createdAt: new Date().toISOString(),
    };
    await newClientRef.set(clientData);

    console.log("Client created successfully:", newClientRef.key, clientData);
    res.status(201).json({ message: "Client created successfully", id: newClientRef.key });
  } catch (err) {
    console.error("Error in createClient:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const updateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const clientRef = db.ref(`clients/${id}`);
    const snapshot = await clientRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Client not found" });
    }

    await clientRef.update(updates);

    res.status(200).json({ message: "Client updated successfully" });
  } catch (err) {
    console.error("Error in updateClient:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const deleteClient = async (req, res) => {
  try {
    const { id } = req.params;

    const clientRef = db.ref(`clients/${id}`);
    const snapshot = await clientRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Client not found" });
    }

    await clientRef.remove();

    res.status(200).json({ message: "Client deleted successfully" });
  } catch (err) {
    console.error("Error in deleteClient:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { getClients, createClient, updateClient, deleteClient };