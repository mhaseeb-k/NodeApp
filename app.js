const express = require("express");
const path = require("node:path");

const app = express();

const VERSION = "1.0.0";

app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        version: VERSION
    });
});

app.get("/version", (req, res) => {
    res.json({
        version: VERSION
    });
});

module.exports = app;
