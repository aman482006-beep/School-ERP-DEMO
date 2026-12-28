import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

test("index.html references the relocated CSS and classic JavaScript files", () => {
  const html = read("index.html");

  assert.match(html, /href="css\/styles\.css"/);
  assert.match(html, /<script src="js\/app\.js"><\/script>/);
  assert.doesNotMatch(html, /type="module"/);
});

test("the relocated demo assets exist and are not empty", () => {
  for (const path of ["css/styles.css", "js/app.js"]) {
    assert.equal(existsSync(new URL(path, root)), true, `${path} should exist`);
    assert.ok(read(path).trim().length > 0, `${path} should not be empty`);
  }
});

test("the existing demo identity and synthetic-data labels remain present", () => {
  const html = read("index.html");
  const app = read("js/app.js");

  assert.match(html, /CampusOS — School workspace/);
  assert.match(html, /LIVE DEMO DATA/);
  assert.match(html, /Riverdale Public School/);
  assert.match(app, /Sarah Kumar/);
  assert.match(app, /Synthetic data only/);
});
