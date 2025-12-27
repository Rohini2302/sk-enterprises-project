const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors"); // import cors
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const siteRoutes = require("./routes/site.routes");
const upgradeRoutes = require("./routes/upgrade.routes");
const taskRoutes = require("./routes/task.routes");
const serviceRoutes = require("./routes/service.routes");
const rosterRoutes = require("./routes/roster.routes");
const alertRoutes = require("./routes/alert.routes");
const calculatorRoutes = require("./routes/calculator.routes");
const onboardingRoutes = require("./routes/onboarding.routes");
const clientRoutes = require("./routes/client.routes");
const supervisorRoutes = require("./routes/supervisor.routes");

const app = express();

// Enable CORS for all origins (for development)
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:8080"], // Vite default and possible other ports
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(bodyParser.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/sites", siteRoutes);
app.use("/api/upgrade", upgradeRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/roster", rosterRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/calculator", calculatorRoutes);
app.use("/api/onboarding", onboardingRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/supervisors", supervisorRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
