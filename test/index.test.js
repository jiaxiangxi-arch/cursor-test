const { describe, it } = require("node:test");
const assert = require("node:assert");
const http = require("node:http");
const { handleRequest } = require("../src/index");

describe("cursor-test server", () => {
  let server;
  let port;

  it("should respond with hello message on /", async () => {
    server = http.createServer(handleRequest);
    await new Promise((resolve) => {
      server.listen(0, () => {
        port = server.address().port;
        resolve();
      });
    });

    const res = await fetch(`http://localhost:${port}/`);
    const body = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(body.message, "Hello from cursor-test!");

    await new Promise((resolve) => server.close(resolve));
  });

  it("should respond with health check on /health", async () => {
    server = http.createServer(handleRequest);
    await new Promise((resolve) => {
      server.listen(0, () => {
        port = server.address().port;
        resolve();
      });
    });

    const res = await fetch(`http://localhost:${port}/health`);
    const body = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(body.status, "ok");

    await new Promise((resolve) => server.close(resolve));
  });

  it("should respond with 404 for unknown routes", async () => {
    server = http.createServer(handleRequest);
    await new Promise((resolve) => {
      server.listen(0, () => {
        port = server.address().port;
        resolve();
      });
    });

    const res = await fetch(`http://localhost:${port}/unknown`);
    const body = await res.json();
    assert.strictEqual(res.status, 404);
    assert.strictEqual(body.error, "Not found");

    await new Promise((resolve) => server.close(resolve));
  });
});
