const express = require("express");
const cors = require("cors");

const app = express();

// Middleware configuration
app.use(cors());
app.use(express.json());

// Health-check route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Furniture Store API is running.",
    });
});

module.exports = app;