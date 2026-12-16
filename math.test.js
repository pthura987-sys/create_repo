const test = require("node:test");
const assert = require("node:assert/strict");
const { add } = require("./math");

test("add 2 and 3 equals 5", () => {
  assert.equal(add(2, 3), 5);
});