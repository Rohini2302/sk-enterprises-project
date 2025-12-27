const { admin, db } = require("../config/firebase");

// Helper function to sanitize email for Realtime Database path
const sanitizeEmail = (email) => {
  return email.replace(/[@.]/g, '_');
};

const getUsers = async (req, res) => {
  try {
    const usersRef = db.ref('users');
    const snapshot = await usersRef.once('value');
    const users = snapshot.val() || {};

    const userList = Object.keys(users).map(key => ({
      id: key,
      ...users[key]
    }));

    res.status(200).json({ users: userList });
  } catch (err) {
    console.error("Error in getUsers:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if user already exists
    const userRef = db.ref(`users/${sanitizeEmail(email)}`);
    const snapshot = await userRef.once('value');
    if (snapshot.exists()) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Create Firebase Auth user
    const authUser = await admin.auth().createUser({
      email,
      password,
      displayName: name,
    });

    // Store in Realtime Database
    await userRef.set({
      uid: authUser.uid,
      name,
      email,
      role,
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error("Error in createUser:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const updateUser = async (req, res) => {
  try {
    const { email } = req.params;
    const updates = req.body;

    const userRef = db.ref(`users/${sanitizeEmail(email)}`);
    const snapshot = await userRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "User not found" });
    }

    // Update user data
    await userRef.update(updates);

    res.status(200).json({ message: "User updated successfully" });
  } catch (err) {
    console.error("Error in updateUser:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { email } = req.params;

    const sanitizedEmail = sanitizeEmail(email);
    const userRef = db.ref(`users/${sanitizedEmail}`);
    const snapshot = await userRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "User not found" });
    }

    const userData = snapshot.val();

    // Delete from Firebase Auth
    await admin.auth().deleteUser(userData.uid);

    // Delete from Realtime Database
    await userRef.remove();

    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Error in deleteUser:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const getEmployees = async (req, res) => {
  try {
    const employeesRef = db.ref('employees');
    const snapshot = await employeesRef.once('value');
    const employees = snapshot.val() || {};

    const employeeList = Object.keys(employees).map(key => ({
      id: parseInt(key.split('EMP')[1]) || Date.now(), // Extract ID from employeeId
      ...employees[key]
    }));

    res.status(200).json({ employees: employeeList });
  } catch (err) {
    console.error("Error in getEmployees:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const getClients = async (req, res) => {
  try {
    const { userPath } = req.params;
    const clientsRef = db.ref(`users/${userPath}/clients`);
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

const getSupervisor = async (req, res) => {
  try {
    const { sanitizedEmail } = req.params;
    const supervisorRef = db.ref(`users/${sanitizedEmail}/supervisor`);
    const snapshot = await supervisorRef.once('value');
    const supervisor = snapshot.val();

    if (!supervisor) {
      return res.status(404).json({ error: "Supervisor not found" });
    }

    res.status(200).json({ supervisor });
  } catch (err) {
    console.error("Error in getSupervisor:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { getUsers, createUser, updateUser, deleteUser, getEmployees, getClients, getSupervisor };