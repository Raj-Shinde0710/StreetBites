const express = require("express");
const mongoose = require("mongoose");
const donationRoutes = require("./routes/donationRoutes");

const app = express();

// View engine
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/streetbitesDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
app.use("/", donationRoutes);

// Server start
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});