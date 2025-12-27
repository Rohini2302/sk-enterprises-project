// src/firebase.js
const admin = require("firebase-admin");
const serviceAccount = require("../../serviceAccountKey.json"); // make sure this path is correct

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://sk-enterprises-acc01-default-rtdb.firebaseio.com" // Add database URL for Realtime Database
});

const db = admin.database();

module.exports = { admin, db };
