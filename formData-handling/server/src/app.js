
const express = require("express");
const userRoutes = require("./routes/user.routes");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/user", userRoutes);

module.exports = app;
