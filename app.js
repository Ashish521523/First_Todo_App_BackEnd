//external module
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const express = require("express");
const app = express();

//local module (database)
const user = require("./db/user.js");
const connectDB = require("./db/config.js");

//middleware
const cors = require("cors");
app.use(cors());

app.use(express.json());

app.post("/data", async (req, res) => {
  const userData = new user(req.body);
  const result = await userData.save();
  res.send(result);
});

app.get("/data", async (req, res) => {
  const result = await user.find();
  res.send(result);
});

const port = 4004;

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
