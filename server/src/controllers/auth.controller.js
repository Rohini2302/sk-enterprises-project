const { admin, db } = require("../config/firebase");

// Helper function to sanitize email for Realtime Database path
const sanitizeEmail = (email) => {
  return email.replace(/[@.]/g, '_');
};

const signupSuperAdmin = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || role !== "superadmin") {
      return res.status(400).json({ error: "Invalid input" });
    }

    // Check if Realtime Database user already exists
    const userRef = db.ref(`users/${sanitizeEmail(email)}`);
    const snapshot = await userRef.once('value');
    if (snapshot.exists()) {
      return res.status(400).json({ error: "User already exists" });
    }

    // 1️⃣ Create Firebase Authentication user
    const authUser = await admin.auth().createUser({
      email,
      password,
      displayName: name,
    });

    // 2️⃣ Store additional info in Realtime Database
    await userRef.set({
      uid: authUser.uid,
      name,
      email,
      role,
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({ message: "Super Admin created successfully" });
  } catch (err) {
    console.error("Error in signupSuperAdmin:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Verify user exists in Realtime Database
    const userRef = db.ref(`users/${sanitizeEmail(email)}`);
    const snapshot = await userRef.once('value');
    if (!snapshot.exists()) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const userData = snapshot.val();

    // For simplicity, since Firebase Admin doesn't verify passwords directly,
    // we'll assume the frontend handles auth via Firebase SDK.
    // Here, we just return user data if user exists.
    // In production, use Firebase Auth custom tokens or verify via client.

    res.status(200).json({
      message: "Login successful",
      user: {
        uid: userData.uid,
        name: userData.name,
        email: userData.email,
        role: userData.role,
      }
    });
  } catch (err) {
    console.error("Error in login:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { signupSuperAdmin, login };
