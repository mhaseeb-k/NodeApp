
const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../app");

// Test 1: Homepage availability
test("Homepage should return HTTP 200", async () => {
    const response = await request(app).get("/");

    assert.equal(response.status, 200);
});

// Test 2: Homepage content
test("Homepage should contain BashDeploy", async () => {
    const response = await request(app).get("/");

    assert.ok(response.text.includes("BashDeploy"));
});

// Test 3: Application health
test("Health endpoint should return healthy status", async () => {
    const response = await request(app).get("/health");

    assert.equal(response.status, 200);
    assert.equal(response.body.status, "healthy");
});

// Test 4: Version endpoint
test("Version endpoint should return a valid version", async () => {
    const response = await request(app).get("/version");

    assert.equal(response.status, 200);

    assert.match(
        response.body.version,
        /^\d+\.\d+\.\d+$/
    );
});
