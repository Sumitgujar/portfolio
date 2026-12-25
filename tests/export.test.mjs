import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const html = readFileSync("out/index.html", "utf8");
test("Internal anchors resolve to unique targets", () => {
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)];
  assert.ok(anchors.length >= 7);
  for (const [, id] of anchors)
    assert.equal(html.split('id="' + id + '"').length - 1, 1, id);
});
test("Local assets and resume resolve", () => {
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g))
    assert.ok(existsSync("out" + url.split("?")[0]), url);
  assert.match(html, /download="".*?Sumit-Gujar-Resume.pdf/);
  assert.equal(
    readFileSync("out/Sumit-Gujar-Resume.pdf").subarray(0, 5).toString(),
    "%PDF-",
  );
});
test("Metadata and discovery files share an origin", () => {
  const url = html.match(/rel="canonical" href="([^"]+)"/)[1];
  assert.ok(readFileSync("out/sitemap.xml", "utf8").includes(url));
  assert.ok(
    readFileSync("out/robots.txt", "utf8").includes(
      new URL("/sitemap.xml", url).href,
    ),
  );
  assert.ok(html.includes(new URL("/social.png", url).href));
  assert.ok(existsSync("out/social.png"));
});
test("Contact details and project scope appear without JavaScript", () => {
  for (const s of [
    "sumit-gujar-318229289",
    "mailto:sumitgujar1604@gmail.com",
    "github.com/Sumitgujar",
    "Simulated terminal",
    "AWS architecture study",
    "Reference architecture",
    "Upstream AutoClip",
  ])
    assert.ok(html.includes(s), s);
  assert.equal((html.match(/<h1>/g) || []).length, 1);
});
