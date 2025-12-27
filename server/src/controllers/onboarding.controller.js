const { admin, db } = require("../config/firebase");

// Save draft onboarding data
const saveDraft = async (req, res) => {
  try {
    const { userId, draftData } = req.body;

    if (!userId || !draftData) {
      return res.status(400).json({ error: "User ID and draft data are required" });
    }

    const draftRef = db.ref(`onboardingDrafts/${userId}`);
    await draftRef.set({
      ...draftData,
      lastUpdated: new Date().toISOString(),
    });

    res.status(200).json({ message: "Draft saved successfully" });
  } catch (err) {
    console.error("Error in saveDraft:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

// Get draft onboarding data
const getDraft = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const draftRef = db.ref(`onboardingDrafts/${userId}`);
    const snapshot = await draftRef.once('value');
    const draft = snapshot.val();

    if (!draft) {
      return res.status(404).json({ message: "No draft found" });
    }

    res.status(200).json({ draft });
  } catch (err) {
    console.error("Error in getDraft:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

// Submit onboarding data (finalize)
const submitOnboarding = async (req, res) => {
  try {
    const { userId, employeeData, salaryData } = req.body;

    if (!userId || !employeeData) {
      return res.status(400).json({ error: "User ID and employee data are required" });
    }

    // Exclude File objects from employeeData for Firebase storage
    const { photo, employeeSignature, authorizedSignature, ...employeeDataForDB } = employeeData;

    // Save employee data to Firebase
    const employeeRef = db.ref(`employees/${employeeData.employeeId || Date.now()}`);
    await employeeRef.set({
      ...employeeDataForDB,
      submittedAt: new Date().toISOString(),
      submittedBy: userId,
    });

    // Save salary structure if provided
    if (salaryData) {
      const salaryRef = db.ref(`salaryStructures/${employeeData.employeeId}`);
      await salaryRef.set({
        ...salaryData,
        employeeId: employeeData.employeeId,
      });
    }

    // Remove draft after submission
    const draftRef = db.ref(`onboardingDrafts/${userId}`);
    await draftRef.remove();

    res.status(201).json({ message: "Employee onboarded successfully" });
  } catch (err) {
    console.error("Error in submitOnboarding:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { saveDraft, getDraft, submitOnboarding };