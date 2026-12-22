
const express = require("express");

const app = express();

const VERSION = "1.0.0";

// Homepage
app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BashDeploy</title>

            <style>
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    font-family: Arial, sans-serif;
                    background: #0f172a;
                    color: white;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                }

                .container {
                    text-align: center;
                    padding: 50px;
                    background: #1e293b;
                    border-radius: 16px;
                    border: 1px solid #334155;
                }

                h1 {
                    font-size: 48px;
                    color: #38bdf8;
                    margin: 15px 0;
                }

                .version {
                    font-size: 24px;
                    color: #4ade80;
                }

                .status {
                    color: #4ade80;
                    background: #14532d;
                    padding: 10px 20px;
                    border-radius: 8px;
                    display: inline-block;
                }

                .footer {
                    color: #94a3b8;
                    margin-top: 30px;
                    font-size: 14px;
                }
            </style>
        </head>

        <body>
            <div class="container">
                <h1>BashDeploy</h1>

                <p>Automated CI/CD Pipeline Using Bash</p>

                <p class="version">Version ${VERSION}</p>

                <div class="status">
                    Deployment Successful
                </div>

                <p class="footer">
                    GitHub &rarr; Build &rarr; Test &rarr; Deploy
                </p>
            </div>
        </body>
        </html>
    `);
});

// Health check endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        version: VERSION
    });
});

// Version endpoint
app.get("/version", (req, res) => {
    res.json({
        version: VERSION
    });
});

module.exports = app;
