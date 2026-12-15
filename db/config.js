const mongoose = require("mongoose");

const dbURI = process.env.MONGO_URI || "mongodb://localhost:27017/TODO_APP2";

mongoose
  .connect(dbURI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));
