const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");


dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const adminRoutes = require("./routes/AdminRoute");
const formationRoutes = require("./routes/FormationRoutes");
const participantRoutes = require("./routes/ParticipantRoutes");

app.use("/admin", adminRoutes);
app.use("/formations", formationRoutes);
app.use("/participants", participantRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/cdf")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
