const { db } = require("../config/firebase");

const getRoster = async (req, res) => {
  try {
    const rosterRef = db.ref('roster');
    const snapshot = await rosterRef.once('value');
    const roster = snapshot.val() || {};

    const rosterList = Object.keys(roster).map(key => ({
      id: key,
      ...roster[key]
    }));

    res.status(200).json({ roster: rosterList });
  } catch (err) {
    console.error("Error in getRoster:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const createRosterEntry = async (req, res) => {
  try {
    const { date, employeeName, employeeId, designation, shift, shiftTiming, assignedTask, attendance, hours, remark, type, siteClient, supervisor } = req.body;

    if (!date || !employeeName || !employeeId) {
      return res.status(400).json({ error: "Date, employeeName, and employeeId are required" });
    }

    const rosterRef = db.ref('roster');
    const newEntryRef = rosterRef.push();
    const rosterData = {
      date,
      employeeName,
      employeeId,
      designation: designation || '',
      shift: shift || '',
      shiftTiming: shiftTiming || '',
      assignedTask: assignedTask || '',
      attendance: attendance || 'present',
      hours: hours || 8,
      remark: remark || '',
      type: type || 'daily',
      siteClient: siteClient || '',
      supervisor: supervisor || '',
      createdAt: new Date().toISOString(),
    };
    await newEntryRef.set(rosterData);

    console.log("Roster entry created successfully:", newEntryRef.key, rosterData);
    res.status(201).json({ message: "Roster entry created successfully", id: newEntryRef.key });
  } catch (err) {
    console.error("Error in createRosterEntry:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const updateRosterEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const entryRef = db.ref(`roster/${id}`);
    const snapshot = await entryRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Roster entry not found" });
    }

    await entryRef.update(updates);

    res.status(200).json({ message: "Roster entry updated successfully" });
  } catch (err) {
    console.error("Error in updateRosterEntry:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

const deleteRosterEntry = async (req, res) => {
  try {
    const { id } = req.params;

    const entryRef = db.ref(`roster/${id}`);
    const snapshot = await entryRef.once('value');
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Roster entry not found" });
    }

    await entryRef.remove();

    res.status(200).json({ message: "Roster entry deleted successfully" });
  } catch (err) {
    console.error("Error in deleteRosterEntry:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};

module.exports = { getRoster, createRosterEntry, updateRosterEntry, deleteRosterEntry };