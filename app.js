// External module
require("dotenv").config();
const express = require("express");
const cors = require("cors");

// Local module (database)
const user = require("./db/user.js");
const connectDB = require("./db/config.js");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Create item
app.post("/data", async (req, res) => {
  try {
    const userData = new user(req.body);
    const result = await userData.save();
    res.status(201).send(result);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// Get all items
app.get("/data", async (req, res) => {
  try {
    const result = await user.find();
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Delete item by ID
app.delete("/data/:id", async (req, res) => {
  try {
    const deleted = await user.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).send({ message: "Record not found" });
    }
    res.send({ message: "Deleted successfully", deleted });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

const port = process.env.PORT || 4004;

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
