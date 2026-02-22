console.log("🔥 BACKEND SERVER.JS FILE IS RUNNING 🔥");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test root route
app.get("/", (req, res) => {
  res.send("API is running");
});

// 🔥 IMPORT ROUTES HERE (AFTER app is created)
const authRoutes = require("./routes/authRoutes");

// 🔥 MOUNT ROUTES HERE
app.use("/api/auth", authRoutes);

// database
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

const taskRoutes = require("./routes/taskRoutes");
app.use("/api/tasks", taskRoutes);