const { db } = require("../config/firebase");

const calculatePrice = async (req, res) => {
  try {
    const { serviceType, area, duration, staffCount } = req.body;

    if (!serviceType || !area) {
      return res.status(400).json({ error: "Service type and area are required" });
    }

    // Simple calculation logic - can be made more complex
    let baseRate = 0;
    switch (serviceType) {
      case 'security':
        baseRate = 50; // per sq ft per month
        break;
      case 'housekeeping':
        baseRate = 30;
        break;
      case 'maintenance':
        baseRate = 40;
        break;
      default:
        baseRate = 25;
    }

    const totalPrice = baseRate * area * (duration || 1) * (staffCount || 1);

    // Store calculation in Firebase
    const calculationsRef = db.ref('calculations');
    const newCalcRef = calculationsRef.push();
    await newCalcRef.set({
      serviceType,
      area,
      duration: duration || 1,
      staffCount: staffCount || 1,
      totalPrice,
      calculatedAt: new Date().toISOString(),
    });

    res.status(200).json({
      serviceType,
      area,
      duration: duration || 1,
      staffCount: staffCount || 1,
      totalPrice,
      id: newCalcRef.key
    });
  } catch (err) {
    console.error("Error in calculatePrice:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const getCalculations = async (req, res) => {
  try {
    const calculationsRef = db.ref('calculations');
    const snapshot = await calculationsRef.once('value');
    const calculations = snapshot.val() || {};

    const calcList = Object.keys(calculations).map(key => ({
      id: key,
      ...calculations[key]
    }));

    res.status(200).json({ calculations: calcList });
  } catch (err) {
    console.error("Error in getCalculations:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { calculatePrice, getCalculations };