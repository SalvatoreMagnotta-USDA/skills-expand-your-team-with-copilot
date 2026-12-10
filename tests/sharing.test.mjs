import assert from "node:assert/strict";
import test from "node:test";
import { getActivityShareData } from "../src/static/sharing.js";

test("shared links round-trip activity names and preserve the deployed path", () => {
  for (const name of ["Chess Club", "Arts & Crafts / #1?", "Café + 音楽"]) {
    const data = getActivityShareData(
      name,
      "https://school.example/clubs/static/index.html?search=old#activity=Other"
    );
    const url = new URL(data.url);
    assert.equal(url.pathname, "/clubs/static/index.html");
    assert.equal(url.search, "");
    assert.equal(new URLSearchParams(url.hash.slice(1)).get("activity"), name);
  }
});

test("social destinations receive the same direct link without page query data", () => {
  const name = "Arts & Crafts";
  const data = getActivityShareData(
    name,
    "https://school.example/static/index.html?email=private%40example.com#old"
  );
  const links = Object.fromEntries(
    data.links.map(({ label, url }) => [label, new URL(url)])
  );
  assert.equal(links.Facebook.searchParams.get("u"), data.url);
  assert.equal(links.X.searchParams.get("url"), data.url);
  assert.equal(
    links.X.searchParams.get("text"),
    `Check out ${name} at Mergington High School!`
  );
  assert.equal(
    links.WhatsApp.searchParams.get("text"),
    `Check out ${name} at Mergington High School! ${data.url}`
  );
  for (const link of Object.values(links)) {
    assert.equal(link.protocol, "https:");
    assert.ok(!decodeURIComponent(link.href).includes("private@example.com"));
  }
});
