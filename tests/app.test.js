
const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../app");

test("Storefront homepage serves the ecommerce experience", async () => {
    const response = await request(app).get("/");

    assert.equal(response.status, 200);
    assert.match(response.headers["content-type"], /text\/html/);
    assert.match(response.text, /Studio Supply/);
    assert.match(response.text, /product-grid/);
    assert.match(response.text, /shopping bag/);
});

test("Health endpoint should return healthy status", async () => {
    const response = await request(app).get("/health");

    assert.equal(response.status, 200);
    assert.equal(response.body.status, "healthy");
});

test("Version endpoint should return a valid version", async () => {
    const response = await request(app).get("/version");

    assert.equal(response.status, 200);

    assert.match(
        response.body.version,
        /^\d+\.\d+\.\d+$/
    );
});

test("Storefront styles and shopping interactions are served", async () => {
    const [styles, store] = await Promise.all([
        request(app).get("/styles.css"),
        request(app).get("/store.js")
    ]);

    assert.equal(styles.status, 200);
    assert.match(styles.headers["content-type"], /text\/css/);
    assert.match(styles.text, /product-grid/);
    assert.equal(store.status, 200);
    assert.match(store.headers["content-type"], /javascript/);
    assert.match(store.text, /renderProducts/);
    assert.match(store.text, /updateCart/);
});
