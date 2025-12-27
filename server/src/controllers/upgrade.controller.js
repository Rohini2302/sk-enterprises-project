const { db } = require("../config/firebase");

// Helper function to sanitize email
const sanitizeEmail = (email) => {
  return email.replace(/[@.]/g, '_');
};

const upgradeUserRole = async (req, res) => {
  try {
    const { email, newRole } = req.body;

    if (!email || !newRole) {
      return res.status(400).json({ error: "Email and new role are required" });
    }

    const userRef = db.ref(`users/${sanitizeEmail(email)}`);
    const snapshot = await userRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "User not found" });
    }

    // Update role
    await userRef.update({ role: newRole, upgradedAt: new Date().toISOString() });

    res.status(200).json({ message: "User role upgraded successfully" });
  } catch (err) {
    console.error("Error in upgradeUserRole:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const migrateData = async (req, res) => {
  try {
    // Example migration: add a new field to all users
    const usersRef = db.ref('users');
    const snapshot = await usersRef.once('value');
    const users = snapshot.val() || {};

    const updates = {};
    Object.keys(users).forEach(key => {
      if (!users[key].migrated) {
        updates[`${key}/migrated`] = true;
        updates[`${key}/migratedAt`] = new Date().toISOString();
      }
    });

    if (Object.keys(updates).length > 0) {
      await usersRef.update(updates);
    }

    res.status(200).json({ message: "Data migration completed" });
  } catch (err) {
    console.error("Error in migrateData:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { upgradeUserRole, migrateData };